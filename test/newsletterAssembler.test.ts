/// <reference types="vitest" />
import {
  buildNewsletterProductCtaTargets,
  buildNewsletterCandidates,
  createDefaultNewsletterDraft,
  renderNewsletterHtml,
  renderNewsletterMarkdown,
  renderNewsletterPlainText,
  type NewsletterCandidate,
  type NewsletterDraft,
} from '../src/lib/newsletterAssembler';
import { articles } from '../src/data/articles';
import { aarEntries } from '../src/data/aar';
import { events } from '../src/data/events';
import { fieldNotes } from '../src/data/fieldnotes';
import { products } from '../src/data/products';
import { workouts } from '../src/data/workouts';

describe('newsletter assembler', () => {
  const productCtaTargets = buildNewsletterProductCtaTargets(products);

  test('normalizes content sources and only includes approved AARs and published products', () => {
    const candidates = buildNewsletterCandidates({
      articles,
      workouts,
      products,
      aarEntries,
      events,
      fieldNotes,
    });

    expect(candidates.some((candidate) => candidate.id === 'product:ruck-your-way-out')).toBe(false);
    expect(candidates.some((candidate) => candidate.id === 'product:coming-soon')).toBe(false);
    expect(candidates.some((candidate) => candidate.id === 'product:your-first-ruck')).toBe(false);
    expect(candidates.filter((candidate) => candidate.source === 'aar').length).toBe(
      aarEntries.filter((entry) => entry.approved).length,
    );
  });

  test('omits unpublished Product content from markdown, plain text, and html exports', () => {
    const candidates = buildNewsletterCandidates({
      articles,
      workouts,
      products,
      aarEntries,
      events,
      fieldNotes,
    });
    const draft = createDefaultNewsletterDraft(candidates, '2026-05-18');
    const markdown = renderNewsletterMarkdown(draft, candidates, productCtaTargets);
    const plainText = renderNewsletterPlainText(draft, candidates, productCtaTargets);
    const html = renderNewsletterHtml(draft, candidates, productCtaTargets);

    for (const output of [markdown, plainText, html]) {
      expect(output).not.toContain('Ruck Your Way Out');
      expect(output).not.toContain('/library/ruck-your-way-out');
    }
  });

  test('suppresses a persisted draft CTA targeting an unpublished Product', () => {
    const draft = createDefaultNewsletterDraft([], '2026-05-18');
    draft.cta = {
      label: 'Start Your 12-Week Ruck',
      href: '/library/ruck-your-way-out',
    };

    const outputs = [
      renderNewsletterMarkdown(draft, [], productCtaTargets),
      renderNewsletterPlainText(draft, [], productCtaTargets),
      renderNewsletterHtml(draft, [], productCtaTargets),
    ];

    for (const output of outputs) {
      expect(output).not.toContain(draft.cta.label);
      expect(output).not.toContain(draft.cta.href);
    }
  });

  test('keeps a non-Product manual CTA renderable', () => {
    const draft = createDefaultNewsletterDraft([], '2026-05-18');
    draft.cta = { label: 'Read the field notes', href: '/field-notes' };

    expect(renderNewsletterMarkdown(draft, [], productCtaTargets)).toContain('[Read the field notes](/field-notes)');
    expect(renderNewsletterPlainText(draft, [], productCtaTargets)).toContain('Read the field notes: https://ruckingrevolution.org/field-notes');
    expect(renderNewsletterHtml(draft, [], productCtaTargets)).toContain('>Read the field notes</a>');
  });

  test('renders a Product CTA when that Product is published', () => {
    const publishedProducts = products.map((product) =>
      product.id === 'ruck-your-way-out' ? { ...product, published: true } : product,
    );
    const publishedTargets = buildNewsletterProductCtaTargets(publishedProducts);
    const draft = createDefaultNewsletterDraft([], '2026-05-18');

    expect(renderNewsletterMarkdown(draft, [], publishedTargets)).toContain(draft.cta.href);
    expect(renderNewsletterPlainText(draft, [], publishedTargets)).toContain(draft.cta.href);
    expect(renderNewsletterHtml(draft, [], publishedTargets)).toContain(draft.cta.href);
  });

  test('escapes html in candidate and draft content', () => {
    const candidate: NewsletterCandidate = {
      id: 'article:bad',
      source: 'article',
      title: '<script>alert(1)</script>',
      summary: '<img src=x onerror=alert(1)>',
      href: '/learn/articles/bad',
      tags: [],
    };
    const draft: NewsletterDraft = {
      weekOf: '2026-05-18',
      subject: '<b>Weekly</b>',
      preheader: 'Preview',
      intro: 'Intro <script>alert(1)</script>',
      sections: [{ key: 'lead', heading: 'Lead', itemIds: [candidate.id] }],
      cta: { label: 'Read <now>', href: '/learn/articles/bad' },
      status: 'draft',
    };

    const html = renderNewsletterHtml(draft, [candidate], productCtaTargets);

    expect(html).not.toContain('<script>');
    expect(html).not.toContain('<img');
    expect(html).toContain('&lt;b&gt;Weekly&lt;/b&gt;');
    expect(html).toContain('Read &lt;now&gt;');
  });
});
