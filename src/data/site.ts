import { getAarConfiguration } from '@/lib/aarSubmission';

export const site = {
  title: 'Rucking Revolution',
  description: 'A structured knowledge platform for rucking as discipline, leadership practice, and practical field activity.',
  baseUrl: 'https://ruckingrevolution.org',
  primaryNav: [
    { name: 'Home', link: '/' },
    { name: 'Learn', link: '/learn' },
    { name: 'Train', link: '/train' },
    { name: 'Lead', link: '/lead' },
    { name: 'Red Rucker', link: '/red-rucker' },
    { name: 'Settings', link: '/settings' },
  ],
  secondaryNav: [
    { name: 'Privacy Policy', link: '/settings?tab=privacy' },
    { name: 'FAQ', link: '/settings?tab=faq' },
    { name: 'Contact', link: '/contact' },
    { name: 'Social Media', link: '/social' },
    { name: 'Terms', link: '/settings?tab=terms' },
  ],
  footer: {
    mission:
      'A practical knowledge platform for people building strength, steadier routines, and stronger local communities through rucking.',
    columns: [
      {
        title: 'About',
        links: [
          { name: 'Our Story', link: '/settings?tab=about' },
          { name: 'Meet the Team', link: '/settings?tab=about' },
          { name: 'Contact', link: '/contact' },
          { name: 'FAQ', link: '/settings?tab=faq' },
        ],
      },
      {
        title: 'Home',
        links: [
          { name: 'Learn', link: '/learn' },
          { name: 'Train', link: '/train' },
          { name: 'Lead', link: '/lead' },
          { name: 'Red Rucker', link: '/red-rucker' },
        ],
      },
      {
        title: 'Connect',
        links: [
          { name: 'Email Us', link: 'mailto:info@ruckingrevolution.org', external: true },
          { name: 'Facebook', link: 'https://facebook.com/ruckingrevolution', external: true },
          { name: 'Instagram', link: 'https://instagram.com/ruckingrevolution', external: true },
          { name: 'Twitter', link: 'https://twitter.com/ruckingrevolution', external: true },
        ],
      },
      {
        title: 'Legal',
        links: [
          { name: 'Privacy Policy', link: '/settings?tab=privacy' },
          { name: 'Terms of Service', link: '/settings?tab=terms' },
          { name: 'Right to be Forgotten', link: '/settings?tab=privacy#article-17' },
          { name: 'Cookie Preferences', action: 'cookie-preferences' },
        ],
      },
    ],
  },
  brand: {
    colors: {
      primary: '#8B0000',
      secondary: '#1C1C1C',
      accent: '#a23312',
    },
    fonts: {
      heading: 'Arial Narrow, Segoe UI, sans-serif',
      body: 'Segoe UI, system-ui, sans-serif',
    },
  },
  cmsProvider: 'ghost',
  get allowPublicSubmissions() {
    return getAarConfiguration().enabled;
  },
  leadMagnet: {
    title: 'Your First 3 Rucks',
    subtitle: 'One page. Three sessions. A quiet confidence boost.',
    download: '/downloads/the-first-3-rucks-quick-start.html',
  },
  leadBook: {
    link: '/library',
  },
};
