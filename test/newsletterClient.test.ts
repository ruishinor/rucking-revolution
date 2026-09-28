// @vitest-environment jsdom
/// <reference types="vitest" />

describe('newsletter client renderer', () => {
  test('suppresses persisted unpublished Product CTAs while preserving manual CTAs', async () => {
    const draft = {
      weekOf: '2026-05-18',
      subject: 'Weekly',
      preheader: 'Preview',
      intro: 'Intro',
      sections: [{ key: 'lead', heading: 'Lead', itemIds: [] }],
      cta: { label: 'Start Your 12-Week Ruck', href: '/library/ruck-your-way-out' },
      status: 'draft',
    };
    localStorage.setItem(`rr-newsletter-draft:${draft.weekOf}`, JSON.stringify(draft));
    document.body.innerHTML = `
      <script type="application/json" id="newsletter-candidates">[]</script>
      <script type="application/json" id="newsletter-initial-draft">${JSON.stringify(draft)}</script>
      <script type="application/json" id="newsletter-section-defaults">[{"key":"lead","heading":"Lead"}]</script>
      <script type="application/json" id="newsletter-product-cta-targets">[{"href":"/library/ruck-your-way-out","eligible":false}]</script>
      <input id="week-of" /><select id="issue-status"><option value="draft">Draft</option></select>
      <input id="issue-subject" /><input id="issue-preheader" /><textarea id="issue-intro"></textarea>
      <input id="cta-label" /><input id="cta-href" />
      <select id="source-filter"><option value="all">All</option></select>
      <div id="candidate-list"></div><div id="section-list"></div><div id="issue-preview"></div>
      <textarea id="markdown-output"></textarea><textarea id="plain-output"></textarea><textarea id="html-output"></textarea>
    `;

    // @ts-expect-error This browser script is intentionally imported only for side effects.
    await import('../public/scripts/backstage-newsletter.js');
    document.dispatchEvent(new Event('DOMContentLoaded'));

    for (const id of ['issue-preview', 'markdown-output', 'plain-output', 'html-output']) {
      const output = document.getElementById(id);
      const value = output instanceof HTMLTextAreaElement ? output.value : output?.innerHTML;
      expect(value).not.toContain(draft.cta.label);
      expect(value).not.toContain(draft.cta.href);
    }

    const label = document.getElementById('cta-label') as HTMLInputElement;
    const href = document.getElementById('cta-href') as HTMLInputElement;
    label.value = 'Read the field notes';
    href.value = '/field-notes';
    href.dispatchEvent(new Event('input', { bubbles: true }));

    expect((document.getElementById('markdown-output') as HTMLTextAreaElement).value).toContain('[Read the field notes](/field-notes)');
    expect((document.getElementById('plain-output') as HTMLTextAreaElement).value).toContain('https://ruckingrevolution.org/field-notes');
    expect((document.getElementById('html-output') as HTMLTextAreaElement).value).toContain('>Read the field notes</a>');
    expect(document.getElementById('issue-preview')?.innerHTML).toContain('>Read the field notes</a>');
  });
});
