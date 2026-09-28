import type { Article } from '@/data/articles';
import type { AAR } from '@/data/aar';
import type { Event } from '@/data/events';
import type { FieldNote } from '@/data/fieldnotes';
import type { Product } from '@/data/products';
import { isProductPublic, isProductPurchasable } from '@/data/products';
import type { Workout } from '@/data/workouts';
import { newsletterDefaults, newsletterSectionDefaults } from '@/data/newsletter';

export type NewsletterCandidateSource =
  | 'article'
  | 'workout'
  | 'product'
  | 'aar'
  | 'event'
  | 'fieldNote';

export interface NewsletterCandidate {
  id: string;
  source: NewsletterCandidateSource;
  title: string;
  summary: string;
  href: string;
  date?: string;
  tags: string[];
  image?: {
    src: string;
    alt: string;
  };
}

export interface NewsletterDraftSection {
  key: string;
  heading: string;
  itemIds: string[];
}

export interface NewsletterDraft {
  weekOf: string;
  subject: string;
  preheader: string;
  intro: string;
  sections: NewsletterDraftSection[];
  cta: {
    label: string;
    href: string;
  };
  status: 'draft' | 'ready';
}

export interface NewsletterSourceData {
  articles: Article[];
  workouts: Workout[];
  products: Product[];
  aarEntries: AAR[];
  events: Event[];
  fieldNotes: FieldNote[];
}

export interface NewsletterProductCtaTarget {
  href: string;
  eligible: boolean;
}

const sourceLabels: Record<NewsletterCandidateSource, string> = {
  article: 'Article',
  workout: 'Workout',
  product: 'Product',
  aar: 'After-action review',
  event: 'Event',
  fieldNote: 'Field note',
};

function compactText(value: string, fallback = ''): string {
  return (value || fallback).replace(/\s+/g, ' ').trim();
}

function absoluteSiteHref(href: string, baseUrl = 'https://ruckingrevolution.org'): string {
  if (/^https?:\/\//i.test(href)) {
    return href;
  }
  return `${baseUrl}${href.startsWith('/') ? href : `/${href}`}`;
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function getCurrentWeekStart(date = new Date()): string {
  const weekStart = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  const day = weekStart.getUTCDay();
  const diff = day === 0 ? -6 : 1 - day;
  weekStart.setUTCDate(weekStart.getUTCDate() + diff);
  return weekStart.toISOString().slice(0, 10);
}

export function isPublishedProduct(product: Product): boolean {
  return isProductPublic(product) && product.id !== 'coming-soon' && product.purchaseLink !== '#';
}

export function buildNewsletterProductCtaTargets(products: Product[]): NewsletterProductCtaTarget[] {
  return products.map((product) => ({
    href: `/library/${product.id}`,
    // A public coming-soon Product may still appear as a candidate/teaser
    // item, but it must never be the target of a purchase-style newsletter
    // CTA (e.g. "Shop now").
    eligible: isPublishedProduct(product) && isProductPurchasable(product),
  }));
}

function internalSitePath(href: string): string | null {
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

export function isNewsletterCtaEligible(
  cta: NewsletterDraft['cta'],
  productTargets: NewsletterProductCtaTarget[],
): boolean {
  const ctaPath = internalSitePath(cta.href);
  const productTarget = productTargets.find((target) => internalSitePath(target.href) === ctaPath);
  return !productTarget || productTarget.eligible;
}

export function buildNewsletterCandidates(data: NewsletterSourceData): NewsletterCandidate[] {
  const candidates: NewsletterCandidate[] = [
    ...data.articles.map((article) => ({
      id: `article:${article.slug}`,
      source: 'article' as const,
      title: article.title,
      summary: compactText(article.excerpt),
      href: `/learn/articles/${article.slug}`,
      date: article.date,
      tags: article.tags,
      image: article.heroImage,
    })),
    ...data.workouts.map((workout) => ({
      id: `workout:${workout.slug}`,
      source: 'workout' as const,
      title: workout.title,
      summary: compactText(workout.description),
      href: `/train/workouts/${workout.slug}`,
      tags: [workout.difficulty, ...workout.terrain],
    })),
    ...data.products.filter(isPublishedProduct).map((product) => ({
      id: `product:${product.id}`,
      source: 'product' as const,
      title: product.title,
      summary: compactText(product.description),
      href: `/library/${product.id}`,
      tags: [product.category],
      image: product.previewImages[0],
    })),
    ...data.aarEntries.filter((entry) => entry.approved).map((entry) => ({
      id: `aar:${entry.id}`,
      source: 'aar' as const,
      title: entry.title,
      summary: compactText(entry.lessonsLearned[0], entry.conditions),
      href: `/learn/after-action-reviews/${entry.id}`,
      date: entry.date,
      tags: ['after-action-review', entry.location],
      image: entry.heroImage,
    })),
    ...data.events.map((event) => ({
      id: `event:${event.slug}`,
      source: 'event' as const,
      title: event.title,
      summary: compactText(event.description),
      href: `/events/${event.slug}`,
      date: event.date,
      tags: [event.difficulty, event.location],
      image: event.heroImage,
    })),
    ...data.fieldNotes.map((fieldNote) => ({
      id: `fieldNote:${fieldNote.slug}`,
      source: 'fieldNote' as const,
      title: fieldNote.title,
      summary: compactText(fieldNote.insights[0], fieldNote.observations[0]),
      href: `/field-notes/${fieldNote.slug}`,
      date: fieldNote.date,
      tags: fieldNote.terrain,
      image: fieldNote.heroImage,
    })),
  ];

  const seen = new Set<string>();
  return candidates
    .filter((candidate) => {
      if (seen.has(candidate.id)) {
        return false;
      }
      seen.add(candidate.id);
      return true;
    })
    .sort((a, b) => {
      const aTime = a.date ? new Date(a.date).getTime() : 0;
      const bTime = b.date ? new Date(b.date).getTime() : 0;
      return bTime - aTime || a.title.localeCompare(b.title);
    });
}

export function createDefaultNewsletterDraft(
  candidates: NewsletterCandidate[],
  weekOf = getCurrentWeekStart(),
): NewsletterDraft {
  const bySource = (source: NewsletterCandidateSource) =>
    candidates.find((candidate) => candidate.source === source)?.id;

  const seedItems: Record<string, string[]> = {
    lead: [bySource('article'), bySource('product')].filter(Boolean) as string[],
    training: [bySource('workout')].filter(Boolean) as string[],
    community: [bySource('aar'), bySource('fieldNote'), bySource('event')].filter(Boolean) as string[],
    resource: [bySource('product')].filter(Boolean) as string[],
  };

  return {
    weekOf,
    subject: newsletterDefaults.subject,
    preheader: newsletterDefaults.preheader,
    intro: newsletterDefaults.intro,
    sections: newsletterSectionDefaults.map((section) => ({
      key: section.key,
      heading: section.heading,
      itemIds: seedItems[section.key] ?? [],
    })),
    cta: newsletterDefaults.cta,
    status: 'draft',
  };
}

function getSectionItems(section: NewsletterDraftSection, candidates: NewsletterCandidate[]) {
  const byId = new Map(candidates.map((candidate) => [candidate.id, candidate]));
  return section.itemIds
    .map((id) => byId.get(id))
    .filter((candidate): candidate is NewsletterCandidate => Boolean(candidate));
}

export function renderNewsletterMarkdown(
  draft: NewsletterDraft,
  candidates: NewsletterCandidate[],
  productTargets: NewsletterProductCtaTarget[],
): string {
  const lines = [
    `Subject: ${draft.subject}`,
    `Preheader: ${draft.preheader}`,
    '',
    `# ${draft.subject}`,
    '',
    draft.intro,
    '',
  ];

  for (const section of draft.sections) {
    const items = getSectionItems(section, candidates);
    if (items.length === 0) {
      continue;
    }
    lines.push(`## ${section.heading}`, '');
    for (const item of items) {
      lines.push(`- [${item.title}](${item.href}) - ${item.summary}`);
    }
    lines.push('');
  }

  if (isNewsletterCtaEligible(draft.cta, productTargets)) {
    lines.push(`[${draft.cta.label}](${draft.cta.href})`);
  }
  return lines.join('\n').trim();
}

export function renderNewsletterPlainText(
  draft: NewsletterDraft,
  candidates: NewsletterCandidate[],
  productTargets: NewsletterProductCtaTarget[],
): string {
  const lines = [draft.subject, draft.preheader, '', draft.intro, ''];

  for (const section of draft.sections) {
    const items = getSectionItems(section, candidates);
    if (items.length === 0) {
      continue;
    }
    lines.push(section.heading);
    for (const item of items) {
      lines.push(`- ${item.title}: ${item.summary}`);
      lines.push(`  ${absoluteSiteHref(item.href)}`);
    }
    lines.push('');
  }

  if (isNewsletterCtaEligible(draft.cta, productTargets)) {
    lines.push(`${draft.cta.label}: ${absoluteSiteHref(draft.cta.href)}`);
  }
  return lines.join('\n').trim();
}

export function renderNewsletterHtml(
  draft: NewsletterDraft,
  candidates: NewsletterCandidate[],
  productTargets: NewsletterProductCtaTarget[],
): string {
  const sections = draft.sections
    .map((section) => {
      const items = getSectionItems(section, candidates);
      if (items.length === 0) {
        return '';
      }
      const itemHtml = items
        .map(
          (item) => `<li><a href="${escapeHtml(absoluteSiteHref(item.href))}">${escapeHtml(item.title)}</a><br><span>${escapeHtml(sourceLabels[item.source])}: ${escapeHtml(item.summary)}</span></li>`,
        )
        .join('');
      return `<h2>${escapeHtml(section.heading)}</h2><ul>${itemHtml}</ul>`;
    })
    .filter(Boolean)
    .join('');

  return [
    '<article>',
    `<p><strong>${escapeHtml(draft.preheader)}</strong></p>`,
    `<h1>${escapeHtml(draft.subject)}</h1>`,
    `<p>${escapeHtml(draft.intro)}</p>`,
    sections,
    isNewsletterCtaEligible(draft.cta, productTargets)
      ? `<p><a href="${escapeHtml(absoluteSiteHref(draft.cta.href))}">${escapeHtml(draft.cta.label)}</a></p>`
      : '',
    '</article>',
  ].join('');
}
