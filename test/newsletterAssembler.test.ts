/// <reference types="vitest" />
import {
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
  test('normalizes content sources and only includes approved AARs and published products', () => {
    const candidates = buildNewsletterCandidates({
      articles,
      workouts,
      products,
      aarEntries,
      events,
      fieldNotes,
    });

    expect(candidates.some((candidate) => candidate.id === 'product:ruck-your-way-out')).toBe(true);
    expect(candidates.some((candidate) => candidate.id === 'product:coming-soon')).toBe(false);
    expect(candidates.some((candidate) => candidate.id === 'product:your-first-ruck')).toBe(false);
    expect(candidates.filter((candidate) => candidate.source === 'aar').length).toBe(
      aarEntries.filter((entry) => entry.approved).length,
    );
  });

  test('renders markdown, plain text, and html exports with the launch CTA', () => {
    const candidates = buildNewsletterCandidates({
      articles,
      workouts,
      products,
      aarEntries,
      events,
      fieldNotes,
    });
    const draft = createDefaultNewsletterDraft(candidates, '2026-05-18');

    expect(renderNewsletterMarkdown(draft, candidates)).toContain('Start Your 12-Week Ruck');
    expect(renderNewsletterPlainText(draft, candidates)).toContain('https://ruckingrevolution.org/library/ruck-your-way-out');
    expect(renderNewsletterHtml(draft, candidates)).toContain('Start Your 12-Week Ruck');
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
      cta: { label: 'Read <now>', href: '/library/ruck-your-way-out' },
      status: 'draft',
    };

    const html = renderNewsletterHtml(draft, [candidate]);

    expect(html).not.toContain('<script>');
    expect(html).not.toContain('<img');
    expect(html).toContain('&lt;b&gt;Weekly&lt;/b&gt;');
    expect(html).toContain('Read &lt;now&gt;');
  });
});
