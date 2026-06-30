export interface NewsletterSectionDefault {
  key: string;
  heading: string;
  description: string;
}

export const newsletterSectionDefaults: NewsletterSectionDefault[] = [
  {
    key: 'lead',
    heading: 'Start Here',
    description: 'The main idea or resource for this issue.',
  },
  {
    key: 'training',
    heading: 'Training',
    description: 'A workout, progression, or practical training note.',
  },
  {
    key: 'community',
    heading: 'Community',
    description: 'A field note, AAR, event, or group-building resource.',
  },
  {
    key: 'resource',
    heading: 'Resource',
    description: 'A product, guide, or archive link readers can use next.',
  },
];

export const newsletterDefaults = {
  subject: 'Rucking Revolution Weekly',
  preheader: 'A practical rucking brief for training, resilience, and real-world connection.',
  intro:
    'This week: one practical idea, one training step, and one way to make rucking more useful in real life.',
  cta: {
    label: 'Start Your 12-Week Ruck',
    href: '/library/ruck-your-way-out',
  },
};
