import { expect, test, type Locator, type Page } from '@playwright/test';

const themes = ['dark', 'light', 'classic'] as const;

const darkRouteTargets = [
  { route: '/', directSelectors: ['.hero-title', '.quote-text'] },
  { route: '/learn', directSelectors: [] },
  { route: '/train', directSelectors: [] },
  { route: '/lead', directSelectors: [] },
  { route: '/settings', directSelectors: [] },
  { route: '/learn/articles', directSelectors: [] },
  { route: '/contact', directSelectors: [] },
  { route: '/newsletter', directSelectors: [] },
  { route: '/start-here', directSelectors: [] },
  { route: '/why-rucking', directSelectors: [] },
  { route: '/social', directSelectors: [] },
  { route: '/library', directSelectors: [] },
  { route: '/learn/library', directSelectors: [] },
  { route: '/train/testing', directSelectors: [] },
  { route: '/train/workouts', directSelectors: [] },
  { route: '/train/workouts/all', directSelectors: [] },
  { route: '/train/workouts/essential-basics', directSelectors: [] },
  { route: '/train/programming-principles', directSelectors: [] },
  { route: '/lead/crew-tactics', directSelectors: [] },
  { route: '/lead/ruck-clubs-on-social-media', directSelectors: [] },
  { route: '/lead/ruck-clubs/social-media', directSelectors: [] },
  { route: '/learn/after-action-reviews', directSelectors: [] },
  { route: '/learn/after-action-reviews/archive', directSelectors: [] },
  { route: '/learn/after-action-reviews/aar-dublin-heavy-2015-06', directSelectors: [] },
  { route: '/learn/after-action-reviews/submit', directSelectors: [] },
  { route: '/learn/knowledgebase/recommended-reading', directSelectors: [] },
  { route: '/learn/knowledgebase/international-events', directSelectors: [] },
  { route: '/learn/knowledgebase/international-events/nijmegen', directSelectors: [] },
  { route: '/train/performance-kit', directSelectors: [] },
  { route: '/train/performance-kit/mobility-band/upper-body/', directSelectors: [] },
  { route: '/train/performance-kit/mobility-band/lower-body/', directSelectors: [] },
  { route: '/train/performance-kit/mobility-band/upper-body/push-up', directSelectors: [] },
  { route: '/train/performance-kit/mobility-band/lower-body/glute-bridge', directSelectors: [] },
  { route: '/train/performance-kit/ankle-wrap', directSelectors: [] },
  { route: '/train/performance-kit/release-ball', directSelectors: [] },
] as const;

const darkRouteGroups = [
  { name: 'core and utility routes', targets: darkRouteTargets.slice(0, 10) },
  { name: 'catalogue, training, and leadership routes', targets: darkRouteTargets.slice(10, 21) },
  { name: 'Learn support routes', targets: darkRouteTargets.slice(21, 28) },
  { name: 'Performance Kit routes', targets: darkRouteTargets.slice(28) },
] as const;

const regressionRouteTargets = [
  '/',
  '/learn',
  '/train',
  '/lead',
  '/settings',
  '/learn/articles',
  '/why-rucking',
  '/contact',
  '/newsletter',
  '/social',
  '/learn/after-action-reviews',
  '/learn/after-action-reviews/aar-dublin-heavy-2015-06',
  '/train/programming-principles',
  '/train/workouts/all',
  '/learn/knowledgebase/recommended-reading',
  '/learn/knowledgebase/international-events',
  '/train/performance-kit',
  '/train/performance-kit/mobility-band/upper-body/push-up',
  '/train/performance-kit/mobility-band/lower-body/glute-bridge',
  '/train/performance-kit/ankle-wrap',
  '/train/performance-kit/release-ball',
] as const;

const settingsTabs = ['faq', 'privacy', 'terms', 'typography'] as const;

type MeasuredContrast = {
  background: string;
  contrast: number;
  fontSize: number;
  fontWeight: number;
  foreground: string;
  selector: string;
  tag: string;
  text: string;
  threshold: number;
};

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

async function measureContrasts(locator: Locator): Promise<MeasuredContrast[]> {
  return locator.evaluateAll((elements) => {
    type Color = { r: number; g: number; b: number; alpha: number };

    const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
    const srgbEncode = (value: number) => {
      const channel = clamp(value);
      return channel <= 0.0031308
        ? 12.92 * channel
        : (1.055 * Math.pow(channel, 1 / 2.4)) - 0.055;
    };
    const oklabToRgb = (lightness: number, a: number, b: number, alpha: number): Color => {
      const lRoot = lightness + (0.3963377774 * a) + (0.2158037573 * b);
      const mRoot = lightness - (0.1055613458 * a) - (0.0638541728 * b);
      const sRoot = lightness - (0.0894841775 * a) - (1.291485548 * b);
      const l = lRoot ** 3;
      const m = mRoot ** 3;
      const s = sRoot ** 3;
      const redLinear = (4.0767416621 * l) - (3.3077115913 * m) + (0.2309699292 * s);
      const greenLinear = (-1.2684380046 * l) + (2.6097574011 * m) - (0.3413193965 * s);
      const blueLinear = (-0.0041960863 * l) - (0.7034186147 * m) + (1.707614701 * s);

      return {
        r: srgbEncode(redLinear) * 255,
        g: srgbEncode(greenLinear) * 255,
        b: srgbEncode(blueLinear) * 255,
        alpha: clamp(alpha),
      };
    };
    const parseAlpha = (value: string | undefined) => {
      if (!value) return 1;
      const trimmed = value.trim();
      return trimmed.endsWith('%')
        ? clamp(Number.parseFloat(trimmed) / 100)
        : clamp(Number.parseFloat(trimmed));
    };
    const parseRgbChannel = (value: string) => {
      const trimmed = value.trim();
      return trimmed.endsWith('%')
        ? clamp(Number.parseFloat(trimmed) / 100) * 255
        : clamp(Number.parseFloat(trimmed), 0, 255);
    };
    const parseLightness = (value: string) => {
      const trimmed = value.trim();
      return trimmed.endsWith('%')
        ? clamp(Number.parseFloat(trimmed) / 100)
        : clamp(Number.parseFloat(trimmed));
    };
    const parse = (value: string): Color => {
      const normalized = value.trim().toLowerCase();
      if (normalized === 'transparent') {
        return { r: 0, g: 0, b: 0, alpha: 0 };
      }

      const rgbMatch = normalized.match(/^rgba?\((.+)\)$/);
      if (rgbMatch) {
        const [channelsPart, alphaPart] = rgbMatch[1].split('/').map((part) => part.trim());
        const channels = channelsPart.includes(',')
          ? channelsPart.split(',').map((part) => part.trim())
          : channelsPart.split(/\s+/).filter(Boolean);
        if (channels.length < 3) {
          throw new Error(`Unsupported computed color: ${value}`);
        }
        const legacyAlpha = channels.length > 3 ? channels[3] : undefined;
        return {
          r: parseRgbChannel(channels[0]),
          g: parseRgbChannel(channels[1]),
          b: parseRgbChannel(channels[2]),
          alpha: parseAlpha(alphaPart ?? legacyAlpha),
        };
      }

      const oklabMatch = normalized.match(/^oklab\((.+)\)$/);
      if (oklabMatch) {
        const [channelsPart, alphaPart] = oklabMatch[1].split('/').map((part) => part.trim());
        const channels = channelsPart.split(/\s+/).filter(Boolean);
        if (channels.length !== 3) {
          throw new Error(`Unsupported computed color: ${value}`);
        }
        return oklabToRgb(
          parseLightness(channels[0]),
          Number.parseFloat(channels[1]),
          Number.parseFloat(channels[2]),
          parseAlpha(alphaPart),
        );
      }

      const oklchMatch = normalized.match(/^oklch\((.+)\)$/);
      if (oklchMatch) {
        const [channelsPart, alphaPart] = oklchMatch[1].split('/').map((part) => part.trim());
        const channels = channelsPart.split(/\s+/).filter(Boolean);
        if (channels.length !== 3) {
          throw new Error(`Unsupported computed color: ${value}`);
        }
        const chroma = Number.parseFloat(channels[1]);
        const hue = Number.parseFloat(channels[2]) * (Math.PI / 180);
        return oklabToRgb(
          parseLightness(channels[0]),
          chroma * Math.cos(hue),
          chroma * Math.sin(hue),
          parseAlpha(alphaPart),
        );
      }

      throw new Error(`Unsupported computed color: ${value}`);
    };
    const composite = (foreground: Color, background: Color): Color => {
      const alpha = foreground.alpha + (background.alpha * (1 - foreground.alpha));
      if (alpha <= 0) {
        return { r: 0, g: 0, b: 0, alpha: 0 };
      }
      return {
        r: ((foreground.r * foreground.alpha) + (background.r * background.alpha * (1 - foreground.alpha))) / alpha,
        g: ((foreground.g * foreground.alpha) + (background.g * background.alpha * (1 - foreground.alpha))) / alpha,
        b: ((foreground.b * foreground.alpha) + (background.b * background.alpha * (1 - foreground.alpha))) / alpha,
        alpha,
      };
    };
    const linear = (channel: number) => {
      const normalized = clamp(channel, 0, 255) / 255;
      return normalized <= 0.04045
        ? normalized / 12.92
        : Math.pow((normalized + 0.055) / 1.055, 2.4);
    };
    const relativeLuminance = (color: Color) => (
      (0.2126 * linear(color.r))
      + (0.7152 * linear(color.g))
      + (0.0722 * linear(color.b))
    );

    return elements.flatMap((element) => {
      if (!(element instanceof HTMLElement)) return [];
      if (element.closest('.sr-only, [aria-hidden="true"]')) return [];

      const rect = element.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return [];

      let visibilityAncestor: Element | null = element;
      while (visibilityAncestor) {
        const visibilityStyle = getComputedStyle(visibilityAncestor);
        if (
          visibilityStyle.display === 'none'
          || visibilityStyle.visibility === 'hidden'
          || Number.parseFloat(visibilityStyle.opacity) <= 0.01
        ) {
          return [];
        }
        visibilityAncestor = visibilityAncestor.parentElement;
      }

      const style = getComputedStyle(element);
      const directText = [...element.childNodes]
        .filter((node) => node.nodeType === Node.TEXT_NODE)
        .map((node) => node.textContent?.replace(/\s+/g, ' ').trim() ?? '')
        .filter(Boolean)
        .join(' ');

      const textCandidates: Array<{ foreground: string; text: string }> = [];
      if (directText) {
        textCandidates.push({ foreground: style.color, text: directText });
      }

      if (element instanceof HTMLInputElement) {
        const inputType = element.type.toLowerCase();
        if (!['hidden', 'checkbox', 'radio', 'range', 'color', 'file'].includes(inputType)) {
          if (element.value) {
            textCandidates.push({ foreground: style.color, text: element.value });
          } else if (element.placeholder) {
            textCandidates.push({ foreground: getComputedStyle(element, '::placeholder').color, text: element.placeholder });
          }
        }
      } else if (element instanceof HTMLTextAreaElement) {
        if (element.value) {
          textCandidates.push({ foreground: style.color, text: element.value });
        } else if (element.placeholder) {
          textCandidates.push({ foreground: getComputedStyle(element, '::placeholder').color, text: element.placeholder });
        }
      } else if (element instanceof HTMLSelectElement) {
        const selectedText = element.selectedOptions[0]?.textContent?.replace(/\s+/g, ' ').trim();
        if (selectedText) {
          textCandidates.push({ foreground: style.color, text: selectedText });
        }
      }

      if (textCandidates.length === 0) return [];

      const backgrounds: Color[] = [];
      let ancestor: Element | null = element;
      while (ancestor) {
        const candidate = parse(getComputedStyle(ancestor).backgroundColor);
        if (candidate.alpha > 0) {
          backgrounds.push(candidate);
        }
        ancestor = ancestor.parentElement;
      }

      let background: Color = { r: 255, g: 255, b: 255, alpha: 1 };
      for (const layer of backgrounds.reverse()) {
        background = composite(layer, background);
      }

      const fontSize = Number.parseFloat(style.fontSize);
      const parsedFontWeight = Number.parseInt(style.fontWeight, 10);
      const fontWeight = Number.isFinite(parsedFontWeight) ? parsedFontWeight : 400;
      const threshold = fontSize >= 24 || (fontSize >= 18.66 && fontWeight >= 700) ? 3 : 4.5;
      const classes = [...element.classList].slice(0, 3).join('.');
      const selector = element.id
        ? `#${element.id}`
        : `${element.tagName.toLowerCase()}${classes ? `.${classes}` : ''}`;

      return textCandidates.map((candidate) => {
        const foreground = composite(parse(candidate.foreground), background);
        const first = relativeLuminance(foreground);
        const second = relativeLuminance(background);
        const contrast = (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);

        return {
          background: `rgb(${Math.round(background.r)}, ${Math.round(background.g)}, ${Math.round(background.b)})`,
          contrast,
          fontSize,
          fontWeight,
          foreground: candidate.foreground,
          selector,
          tag: element.tagName.toLowerCase(),
          text: candidate.text.slice(0, 120),
          threshold,
        };
      });
    });
  });
}

async function measureContrast(locator: Locator): Promise<MeasuredContrast> {
  const [measurement] = await measureContrasts(locator);
  if (!measurement) {
    throw new Error('Contrast target did not resolve to an element');
  }
  return measurement;
}
async function expectContrastPass(locator: Locator) {
  const measurement = await measureContrast(locator);
  expect(measurement.contrast, JSON.stringify(measurement)).toBeGreaterThanOrEqual(measurement.threshold);
}

async function expectVisibleTextPass(root: Locator, route: string) {
  const staleSecondary = root.locator('.text-secondary:visible');
  await expect(staleSecondary, `${route}: visible legacy text-secondary foreground remains`).toHaveCount(0);

  const measurements = await measureContrasts(root.locator('*'));
  expect(measurements.length, `${route}: no visible rendered text targets found`).toBeGreaterThan(0);

  const failures = measurements.filter((measurement) => measurement.contrast < measurement.threshold);
  expect(
    failures,
    `${route}: rendered text contrast failures:
${failures.map((failure) => JSON.stringify(failure)).join('\n')}`,
  ).toEqual([]);
}

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

for (const group of darkRouteGroups) {
  test(`UX-001R dark foreground migration covers ${group.name}`, async ({ page }) => {
    for (const target of group.targets) {
      await test.step(target.route, async () => {
        await page.goto(target.route, { waitUntil: 'networkidle' });
        await setTheme(page, 'dark');
        await expectVisibleTextPass(page.locator('main'), target.route);

        for (const selector of target.directSelectors) {
          const element = page.locator(selector);
          await expect(element).toBeVisible();
          await expectContrastPass(element);
        }
      });
    }
  });
}

for (const theme of ['light', 'classic'] as const) {
  test(`UX-001R semantic foregrounds regress safely in ${theme}`, async ({ page }) => {
    // This route sweep scans all visible text across several pages and can exceed
    // the generic 30-second timeout when Chromium workers contend in CI.
    test.setTimeout(60_000);

    for (const route of regressionRouteTargets) {
      await test.step(route, async () => {
        await page.goto(route, { waitUntil: 'networkidle' });
        await setTheme(page, theme);
        await expectVisibleTextPass(page.locator('main'), route);
      });
    }
  });
}

test('UX-001R Settings hidden panels are readable in every theme', async ({ page }) => {
  for (const theme of themes) {
    for (const tab of settingsTabs) {
      await page.goto(`/settings?tab=${tab}`, { waitUntil: 'networkidle' });
      await setTheme(page, theme);

      const panel = page.locator(`#${tab}-tab`);
      await expect(panel).toBeVisible();
      await expectVisibleTextPass(panel, `${theme}/settings?tab=${tab}`);
    }
  }
});

test('UX-001R preserves semantic emphasis surfaces in every theme', async ({ page }) => {
  for (const theme of themes) {
    await page.goto('/', { waitUntil: 'networkidle' });
    await setTheme(page, theme);

    const emphasisSurface = await readTokenColor(page, '--rr-color-emphasis-surface');
    const emphasisForeground = await readTokenColor(page, '--rr-color-emphasis-foreground');

    for (const selector of ['.proof-strip', '.recruit-section', 'footer.bg-emphasis-surface']) {
      await expect(page.locator(selector)).toHaveCSS('background-color', emphasisSurface);
    }

    await expect(page.locator('.proof-value').first()).toHaveCSS('color', emphasisForeground);

    await page.goto('/settings?tab=privacy', { waitUntil: 'networkidle' });
    await setTheme(page, theme);
    for (const selector of ['#privacy-export-preview', '#privacy-erasure-preview']) {
      await expect(page.locator(selector)).toHaveCSS('background-color', emphasisSurface);
      await expect(page.locator(selector)).toHaveCSS('color', emphasisForeground);
    }

    await page.goto('/start-here', { waitUntil: 'networkidle' });
    await setTheme(page, theme);
    const attributeBand = page.locator('section.bg-emphasis-surface');
    await expect(attributeBand).toHaveCSS('background-color', emphasisSurface);
    await expect(attributeBand.locator('.text-emphasis-foreground').first()).toHaveCSS('color', emphasisForeground);
  }
});

test('UX-001R Performance Kit cards and placeholders follow theme surfaces', async ({ page }) => {
  for (const theme of themes) {
    await page.goto('/train/performance-kit', { waitUntil: 'networkidle' });
    await setTheme(page, theme);

    const panel = await readTokenColor(page, '--rr-color-panel');
    const foreground = await readTokenColor(page, '--rr-color-foreground');
    const firstCard = page.locator('main a.bg-panel').first();

    await expect(firstCard).toHaveCSS('background-color', panel);
    await expect(firstCard.locator('h2')).toHaveCSS('color', foreground);
    await expectContrastPass(firstCard.locator('h2'));

    await page.goto('/train/performance-kit/ankle-wrap', { waitUntil: 'networkidle' });
    await setTheme(page, theme);
    const placeholderPanel = await readTokenColor(page, '--rr-color-panel');
    const placeholder = page.locator('.bg-panel').filter({ hasText: 'Illustration coming soon' }).first();
    await expect(placeholder).toBeVisible();
    await expect(placeholder).toHaveCSS('background-color', placeholderPanel);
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

test('UX-001R textual accent hover states retain passing contrast', async ({ page }) => {
  await page.goto('/train/testing', { waitUntil: 'networkidle' });
  await setTheme(page, 'dark');
  const pill = page.locator('main a[href^="/train/testing/"]').first();
  await expect(pill).toBeVisible();
  await pill.hover();
  await expectContrastPass(pill.locator('span').last());

  await page.goto('/train/workouts/essential-basics', { waitUntil: 'networkidle' });
  await setTheme(page, 'dark');
  const shareLink = page.locator('.rr-share-buttons a').first();
  await expect(shareLink).toBeVisible();
  await shareLink.hover();
  await expectContrastPass(shareLink);

  await page.goto('/lead/ruck-clubs-on-social-media', { waitUntil: 'networkidle' });
  await setTheme(page, 'dark');
  const secondaryAction = page.locator('.btn-secondary').first();
  await expect(secondaryAction).toBeVisible();
  await secondaryAction.hover();
  await expectContrastPass(secondaryAction);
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

    const expected = await readTokenColor(page, '--rr-color-primary');
    await expectContrastPass(heading);
    await expect(heading).toHaveCSS('color', expected);
  }
});
