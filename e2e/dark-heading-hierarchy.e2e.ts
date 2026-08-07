import { expect, test, type Locator, type Page } from '@playwright/test';

const themes = ['dark', 'light', 'classic'] as const;

const routeTargets = [
  { route: '/', directSelectors: ['.hero-title', '.quote-text'], minimumCount: 7 },
  { route: '/learn', directSelectors: [], minimumCount: 10 },
  { route: '/train', directSelectors: [], minimumCount: 5 },
  { route: '/lead', directSelectors: [], minimumCount: 5 },
  { route: '/settings', directSelectors: [], minimumCount: 10 },
  { route: '/learn/articles', directSelectors: [], minimumCount: 7 },
] as const;

type MeasuredContrast = {
  background: string;
  contrast: number;
  fontSize: number;
  fontWeight: number;
  foreground: string;
  threshold: number;
};

function parseRgb(value: string) {
  const match = value.match(/rgba?\(([^)]+)\)/);
  if (!match) {
    throw new Error(`Unsupported computed color: ${value}`);
  }

  const [r, g, b, alpha = 1] = match[1].split(',').map(Number);
  return { r, g, b, alpha };
}

function composite(foreground: ReturnType<typeof parseRgb>, background: ReturnType<typeof parseRgb>) {
  return {
    r: (foreground.r * foreground.alpha) + (background.r * (1 - foreground.alpha)),
    g: (foreground.g * foreground.alpha) + (background.g * (1 - foreground.alpha)),
    b: (foreground.b * foreground.alpha) + (background.b * (1 - foreground.alpha)),
    alpha: 1,
  };
}

function linearize(channel: number) {
  const normalized = channel / 255;
  return normalized <= 0.03928
    ? normalized / 12.92
    : Math.pow((normalized + 0.055) / 1.055, 2.4);
}

function luminance(color: ReturnType<typeof parseRgb>) {
  return (
    (0.2126 * linearize(color.r))
    + (0.7152 * linearize(color.g))
    + (0.0722 * linearize(color.b))
  );
}

function contrastRatio(foregroundValue: string, backgroundValue: string) {
  const background = parseRgb(backgroundValue);
  const foreground = composite(parseRgb(foregroundValue), background);
  const first = luminance(foreground);
  const second = luminance(background);
  const lighter = Math.max(first, second);
  const darker = Math.min(first, second);
  return (lighter + 0.05) / (darker + 0.05);
}

async function setTheme(page: Page, theme: (typeof themes)[number]) {
  await page.evaluate((selectedTheme) => {
    window.localStorage.setItem('theme', selectedTheme);
    document.documentElement.setAttribute('data-theme', selectedTheme);
  }, theme);
  await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
}

async function readTokenColor(page: Page, token: string) {
  return page.locator('html').evaluate((element, tokenName) => {
    const probe = document.createElement('span');
    probe.style.color = getComputedStyle(element).getPropertyValue(tokenName).trim();
    document.body.append(probe);
    const resolved = getComputedStyle(probe).color;
    probe.remove();
    return resolved;
  }, token);
}

async function measureContrast(locator: Locator): Promise<MeasuredContrast> {
  return locator.evaluate((element) => {
    const parse = (value: string) => {
      const match = value.match(/rgba?\(([^)]+)\)/);
      if (!match) {
        throw new Error(`Unsupported computed color: ${value}`);
      }
      const [r, g, b, alpha = 1] = match[1].split(',').map(Number);
      return { r, g, b, alpha };
    };
    const flatten = (
      foreground: ReturnType<typeof parse>,
      background: ReturnType<typeof parse>,
    ) => ({
      r: (foreground.r * foreground.alpha) + (background.r * (1 - foreground.alpha)),
      g: (foreground.g * foreground.alpha) + (background.g * (1 - foreground.alpha)),
      b: (foreground.b * foreground.alpha) + (background.b * (1 - foreground.alpha)),
    });
    const linear = (channel: number) => {
      const normalized = channel / 255;
      return normalized <= 0.03928
        ? normalized / 12.92
        : Math.pow((normalized + 0.055) / 1.055, 2.4);
    };
    const relativeLuminance = (color: { r: number; g: number; b: number }) => (
      (0.2126 * linear(color.r))
      + (0.7152 * linear(color.g))
      + (0.0722 * linear(color.b))
    );

    const style = getComputedStyle(element);
    let ancestor: Element | null = element;
    let backgroundValue = getComputedStyle(document.documentElement).backgroundColor;

    while (ancestor) {
      const candidate = getComputedStyle(ancestor).backgroundColor;
      if (parse(candidate).alpha > 0) {
        backgroundValue = candidate;
        break;
      }
      ancestor = ancestor.parentElement;
    }

    const fontSize = Number.parseFloat(style.fontSize);
    const fontWeight = Number.parseInt(style.fontWeight, 10);
    const threshold = fontSize >= 24 || (fontSize >= 18.66 && fontWeight >= 700) ? 3 : 4.5;
    const background = parse(backgroundValue);
    const foreground = flatten(parse(style.color), background);
    const first = relativeLuminance(foreground);
    const second = relativeLuminance(background);
    const contrast = (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);

    return {
      background: backgroundValue,
      contrast,
      fontSize,
      fontWeight,
      foreground: style.color,
      threshold,
    };
  });
}

async function expectContrastPass(locator: Locator) {
  const measurement = await measureContrast(locator);
  expect(measurement.contrast, JSON.stringify(measurement)).toBeGreaterThanOrEqual(measurement.threshold);
}

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

for (const theme of themes) {
  test(`UX-001 confirmed foreground families pass in ${theme}`, async ({ page }) => {
    for (const target of routeTargets) {
      await page.goto(target.route, { waitUntil: 'networkidle' });
      await setTheme(page, theme);

      const staleSecondary = page.locator('main .text-secondary:visible');
      await expect(staleSecondary, `${target.route} still exposes a visible secondary foreground`).toHaveCount(0);

      const mappedForegrounds = page.locator('main .text-foreground:visible');
      expect(await mappedForegrounds.count(), `${target.route} foreground target count`).toBeGreaterThanOrEqual(target.minimumCount);

      for (const element of await mappedForegrounds.all()) {
        await expectContrastPass(element);
      }

      for (const selector of target.directSelectors) {
        const element = page.locator(selector);
        await expect(element).toBeVisible();
        await expectContrastPass(element);
      }
    }
  });
}

test('UX-001 preserves protected secondary backgrounds in every theme', async ({ page }) => {
  for (const theme of themes) {
    await page.goto('/', { waitUntil: 'networkidle' });
    await setTheme(page, theme);

    const secondary = await readTokenColor(page, '--rr-color-secondary');

    for (const selector of ['.proof-strip', '.recruit-section', 'footer.bg-secondary']) {
      await expect(page.locator(selector)).toHaveCSS('background-color', secondary);
    }

    await page.goto('/settings', { waitUntil: 'networkidle' });
    await setTheme(page, theme);
    for (const selector of ['#privacy-export-preview', '#privacy-erasure-preview']) {
      await expect(page.locator(selector)).toHaveCSS('background-color', secondary);
    }

    await page.goto('/start-here', { waitUntil: 'networkidle' });
    await setTheme(page, theme);
    await expect(page.locator('section.bg-secondary')).toHaveCSS('background-color', secondary);
  }
});

test('UX-001 affected interactive headings retain passing hover and focus states', async ({ page }) => {
  await page.goto('/learn', { waitUntil: 'networkidle' });
  await setTheme(page, 'dark');

  const learnCard = page.locator('a[href="/learn/articles"]');
  const learnHeading = learnCard.locator('h3');
  await learnCard.hover();
  await expectContrastPass(learnHeading);
  await learnCard.focus();
  await expectContrastPass(learnHeading);

  await page.goto('/lead', { waitUntil: 'networkidle' });
  await setTheme(page, 'dark');
  const leadCard = page.locator('a[href="/lead/ruck-clubs"]');
  const leadHeading = leadCard.locator('h3');
  await leadCard.hover();
  await expectContrastPass(leadHeading);
  await leadCard.focus();
  await expectContrastPass(leadHeading);

  await page.goto('/', { waitUntil: 'networkidle' });
  await setTheme(page, 'dark');
  const pillar = page.locator('a[href="/learn"]').filter({ has: page.locator('h3') }).first();
  const pillarHeading = pillar.locator('h3');
  await pillar.hover();
  await expectContrastPass(pillarHeading);
  await pillar.focus();
  await expectContrastPass(pillarHeading);

  await page.goto('/learn/articles', { waitUntil: 'networkidle' });
  await setTheme(page, 'dark');
  const articleLink = page.locator('article h2 a').first();
  await articleLink.hover();
  await expectContrastPass(articleLink);
});

test('UX-001 Light and Classic keep the established brand hover color', async ({ page }, testInfo) => {
  for (const theme of ['light', 'classic'] as const) {
    await page.goto('/learn', { waitUntil: 'networkidle' });
    await setTheme(page, theme);

    const card = page.locator('a[href="/learn/articles"]');
    const heading = card.locator('h3');

    if (testInfo.project.name.includes('mobile')) {
      await card.focus();
      await expect(heading).toHaveCSS('color', await readTokenColor(page, '--rr-color-foreground'));
      await expectContrastPass(heading);
      continue;
    }

    await card.hover();

    const actual = await heading.evaluate((element) => getComputedStyle(element).color);
    const expected = await readTokenColor(page, '--rr-color-primary');

    expect(contrastRatio(actual, await heading.evaluate((element) => {
      let ancestor: Element | null = element;
      while (ancestor) {
        const candidate = getComputedStyle(ancestor).backgroundColor;
        const match = candidate.match(/rgba?\(([^)]+)\)/);
        const alpha = match ? (match[1].split(',').map(Number)[3] ?? 1) : 0;
        if (alpha > 0) {
          return candidate;
        }
        ancestor = ancestor.parentElement;
      }
      return getComputedStyle(document.documentElement).backgroundColor;
    }))).toBeGreaterThanOrEqual(4.5);
    await expect(heading).toHaveCSS('color', expected);
  }
});
