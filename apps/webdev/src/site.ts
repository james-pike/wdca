/** Site-wide facts in one place. */
export const SITE = {
  name: 'webdev.ca',
  url: 'https://webdev.ca',
  // TODO(owner): confirm the address enquiries should go to.
  email: 'hello@webdev.ca',
  description:
    'webdev.ca designs, builds, markets and hosts fast websites for Canadian businesses.',
};

/** Sections of the home page that the header links to. */
export const NAV = [
  { label: 'Work', href: '/#work' },
  { label: 'Process', href: '/#process' },
];

/** Pages of their own. */
export const PAGES = [
  { label: 'About', href: '/about/' },
  { label: 'Pricing', href: '/pricing/' },
  { label: 'Contact', href: '/contact/' },
];

/** Every home-page section, for the footer. */
export const SECTIONS = [
  { label: 'Work', href: '/#work' },
  { label: 'How it stays fast', href: '/#speed' },
  { label: 'Process', href: '/#process' },
  { label: 'Questions', href: '/#questions' },
];

export const SERVICES = ['Design', 'Development', 'Marketing', 'Hosting', 'AI'] as const;
