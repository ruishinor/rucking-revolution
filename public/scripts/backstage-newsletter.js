function parseJsonScript(id) {
  const script = document.getElementById(id);
  if (!(script instanceof HTMLScriptElement) || !script.textContent) {
    return null;
  }

  try {
    return JSON.parse(script.textContent);
  } catch {
    return null;
  }
}

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function initBackstageNewsletter() {
  const candidates = parseJsonScript('newsletter-candidates');
  const initialDraft = parseJsonScript('newsletter-initial-draft');
  const sectionDefaults = parseJsonScript('newsletter-section-defaults');
  const productCtaTargets = parseJsonScript('newsletter-product-cta-targets');

  if (!Array.isArray(candidates) || !initialDraft || !Array.isArray(sectionDefaults) || !Array.isArray(productCtaTargets)) {
    return;
  }

  if (document.body.dataset.backstageNewsletterBound === 'true') {
    return;
  }

  document.body.dataset.backstageNewsletterBound = 'true';

  const sourceLabels = {
    article: 'Article',
    workout: 'Workout',
    product: 'Product',
    aar: 'AAR',
    event: 'Event',
    fieldNote: 'Field note',
  };

  const byId = new Map(candidates.map((candidate) => [candidate.id, candidate]));
  let draft = loadDraft(initialDraft);

  function absoluteHref(href) {
    if (/^https?:\/\//i.test(href)) {
      return href;
    }
    return `https://ruckingrevolution.org${href.startsWith('/') ? href : `/${href}`}`;
  }

  function internalSitePath(href) {
    try {
      const target = new URL(href, 'https://ruckingrevolution.org');
      if (target.protocol !== 'https:' || target.hostname !== 'ruckingrevolution.org') {
        return null;
      }
      return target.pathname.replace(/\/+$/, '') || '/';
    } catch {
      return null;
    }
  }

  function isCtaEligible() {
    const ctaPath = internalSitePath(draft.cta.href);
    const productTarget = productCtaTargets.find((target) => internalSitePath(target.href) === ctaPath);
    return !productTarget || productTarget.eligible;
  }

  function storageKey(weekOf = draft.weekOf) {
    return `rr-newsletter-draft:${weekOf}`;
  }

  function loadDraft(fallback) {
    try {
      const saved = localStorage.getItem(storageKey(fallback.weekOf));
      return saved ? { ...fallback, ...JSON.parse(saved) } : fallback;
    } catch {
      return fallback;
    }
  }

  function saveDraft() {
    try {
      localStorage.setItem(storageKey(), JSON.stringify(draft));
    } catch {
      // Local storage can be blocked in hardened browsers.
    }
  }

  function element(id) {
    return document.getElementById(id);
  }

  function syncForm() {
    element('week-of').value = draft.weekOf;
    element('issue-status').value = draft.status;
    element('issue-subject').value = draft.subject;
    element('issue-preheader').value = draft.preheader;
    element('issue-intro').value = draft.intro;
    element('cta-label').value = draft.cta.label;
    element('cta-href').value = draft.cta.href;
  }

  function readForm() {
    const previousWeek = draft.weekOf;
    draft = {
      ...draft,
      weekOf: element('week-of').value,
      status: element('issue-status').value,
      subject: element('issue-subject').value,
      preheader: element('issue-preheader').value,
      intro: element('issue-intro').value,
      cta: {
        label: element('cta-label').value,
        href: element('cta-href').value,
      },
    };

    if (previousWeek !== draft.weekOf) {
      const loaded = loadDraft(draft);
      draft = { ...draft, ...loaded, weekOf: draft.weekOf };
      syncForm();
    }
  }

  function sectionOptions(selectedKey) {
    return sectionDefaults
      .map((section) => `<option value="${section.key}" ${section.key === selectedKey ? 'selected' : ''}>${escapeHtml(section.heading)}</option>`)
      .join('');
  }

  function renderCandidateList() {
    const filter = element('source-filter').value;
    const visible = filter === 'all' ? candidates : candidates.filter((candidate) => candidate.source === filter);
    const list = element('candidate-list');
    list.innerHTML = visible
      .map((candidate) => `
        <article class="rounded border border-border p-3">
          <div class="mb-2 flex items-center justify-between gap-3">
            <span class="label-mono">${escapeHtml(sourceLabels[candidate.source] || candidate.source)}</span>
            <select class="section-target rounded border border-border bg-surface px-2 py-1 text-xs" data-candidate-id="${escapeHtml(candidate.id)}">
              ${sectionOptions('lead')}
            </select>
          </div>
          <h3 class="font-semibold text-secondary">${escapeHtml(candidate.title)}</h3>
          <p class="mt-1 text-sm text-muted-foreground">${escapeHtml(candidate.summary)}</p>
          <div class="mt-3 flex items-center justify-between gap-3">
            <a href="${escapeHtml(candidate.href)}" target="_blank" rel="noopener noreferrer" class="text-xs font-semibold text-primary hover:underline">Open source</a>
            <button type="button" class="btn btn-utility btn-sm" data-add-candidate="${escapeHtml(candidate.id)}">Add</button>
          </div>
        </article>
      `)
      .join('');
  }

  function moveItem(sectionKey, itemId, direction) {
    const section = draft.sections.find((entry) => entry.key === sectionKey);
    if (!section) {
      return;
    }

    const index = section.itemIds.indexOf(itemId);
    const nextIndex = index + direction;
    if (index < 0 || nextIndex < 0 || nextIndex >= section.itemIds.length) {
      return;
    }

    const next = [...section.itemIds];
    [next[index], next[nextIndex]] = [next[nextIndex], next[index]];
    section.itemIds = next;
  }

  function renderSections() {
    element('section-list').innerHTML = draft.sections
      .map((section) => {
        const items = section.itemIds.map((id) => byId.get(id)).filter(Boolean);
        return `
          <section class="rounded border border-border p-4">
            <div class="mb-3">
              <label class="label-mono mb-1 block">Section heading</label>
              <input class="section-heading w-full p-2" data-section-key="${escapeHtml(section.key)}" value="${escapeHtml(section.heading)}" />
            </div>
            <div class="space-y-2">
              ${items.length > 0 ? items.map((item) => `
                <div class="flex items-center justify-between gap-3 rounded bg-muted-50 p-2 text-sm">
                  <span>${escapeHtml(item.title)}</span>
                  <span class="flex gap-1">
                    <button type="button" class="rounded border px-2 py-1" data-move="-1" data-section-key="${escapeHtml(section.key)}" data-item-id="${escapeHtml(item.id)}">Up</button>
                    <button type="button" class="rounded border px-2 py-1" data-move="1" data-section-key="${escapeHtml(section.key)}" data-item-id="${escapeHtml(item.id)}">Down</button>
                    <button type="button" class="rounded border px-2 py-1" data-remove-item="${escapeHtml(item.id)}" data-section-key="${escapeHtml(section.key)}">Remove</button>
                  </span>
                </div>
              `).join('') : '<p class="text-sm text-muted-foreground">No items selected yet.</p>'}
            </div>
          </section>
        `;
      })
      .join('');
  }

  function getSectionItems(section) {
    return section.itemIds.map((id) => byId.get(id)).filter(Boolean);
  }

  function renderMarkdown() {
    const lines = [`Subject: ${draft.subject}`, `Preheader: ${draft.preheader}`, '', `# ${draft.subject}`, '', draft.intro, ''];
    for (const section of draft.sections) {
      const items = getSectionItems(section);
      if (!items.length) {
        continue;
      }

      lines.push(`## ${section.heading}`, '');
      for (const item of items) {
        lines.push(`- [${item.title}](${item.href}) - ${item.summary}`);
      }
      lines.push('');
    }
    if (isCtaEligible()) {
      lines.push(`[${draft.cta.label}](${draft.cta.href})`);
    }
    return lines.join('\n').trim();
  }

  function renderPlain() {
    const lines = [draft.subject, draft.preheader, '', draft.intro, ''];
    for (const section of draft.sections) {
      const items = getSectionItems(section);
      if (!items.length) {
        continue;
      }

      lines.push(section.heading);
      for (const item of items) {
        lines.push(`- ${item.title}: ${item.summary}`);
        lines.push(`  ${absoluteHref(item.href)}`);
      }
      lines.push('');
    }
    if (isCtaEligible()) {
      lines.push(`${draft.cta.label}: ${absoluteHref(draft.cta.href)}`);
    }
    return lines.join('\n').trim();
  }

  function renderHtml() {
    const sections = draft.sections
      .map((section) => {
        const items = getSectionItems(section);
        if (!items.length) {
          return '';
        }

        const itemHtml = items
          .map((item) => `<li><a href="${escapeHtml(absoluteHref(item.href))}">${escapeHtml(item.title)}</a><br><span>${escapeHtml(sourceLabels[item.source])}: ${escapeHtml(item.summary)}</span></li>`)
          .join('');
        return `<h2>${escapeHtml(section.heading)}</h2><ul>${itemHtml}</ul>`;
      })
      .join('');

    const cta = isCtaEligible()
      ? `<p><a href="${escapeHtml(absoluteHref(draft.cta.href))}">${escapeHtml(draft.cta.label)}</a></p>`
      : '';
    return `<article><p><strong>${escapeHtml(draft.preheader)}</strong></p><h1>${escapeHtml(draft.subject)}</h1><p>${escapeHtml(draft.intro)}</p>${sections}${cta}</article>`;
  }

  function renderPreviewAndExports() {
    const html = renderHtml();
    element('issue-preview').innerHTML = html;
    element('markdown-output').value = renderMarkdown();
    element('plain-output').value = renderPlain();
    element('html-output').value = html;
  }

  function renderAll() {
    renderCandidateList();
    renderSections();
    renderPreviewAndExports();
    saveDraft();
  }

  syncForm();
  renderAll();

  document.querySelectorAll('#week-of, #issue-status, #issue-subject, #issue-preheader, #issue-intro, #cta-label, #cta-href').forEach((input) => {
    input.addEventListener('input', () => {
      readForm();
      renderAll();
    });
  });

  element('source-filter').addEventListener('change', renderCandidateList);

  document.addEventListener('click', async (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) {
      return;
    }

    const addId = target.dataset.addCandidate;
    if (addId) {
      const select = document.querySelector(`.section-target[data-candidate-id="${CSS.escape(addId)}"]`);
      const sectionKey = select?.value || 'lead';
      const section = draft.sections.find((entry) => entry.key === sectionKey);
      if (section && !section.itemIds.includes(addId)) {
        section.itemIds.push(addId);
        renderAll();
      }
      return;
    }

    const removeId = target.dataset.removeItem;
    if (removeId) {
      const section = draft.sections.find((entry) => entry.key === target.dataset.sectionKey);
      if (section) {
        section.itemIds = section.itemIds.filter((id) => id !== removeId);
        renderAll();
      }
      return;
    }

    const move = target.dataset.move;
    if (move) {
      moveItem(target.dataset.sectionKey, target.dataset.itemId, Number(move));
      renderAll();
      return;
    }

    const copyTarget = target.dataset.copyTarget;
    if (copyTarget) {
      const output = element(copyTarget);
      if (output instanceof HTMLTextAreaElement) {
        await navigator.clipboard.writeText(output.value);
        const previousLabel = target.textContent;
        target.textContent = 'Copied';
        window.setTimeout(() => {
          target.textContent = previousLabel;
        }, 1200);
      }
    }
  });

  document.addEventListener('input', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement) || !target.classList.contains('section-heading')) {
      return;
    }

    const section = draft.sections.find((entry) => entry.key === target.dataset.sectionKey);
    if (section) {
      section.heading = target.value;
      renderPreviewAndExports();
      saveDraft();
    }
  });
}

document.addEventListener('astro:page-load', initBackstageNewsletter);

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initBackstageNewsletter, { once: true });
} else {
  initBackstageNewsletter();
}
