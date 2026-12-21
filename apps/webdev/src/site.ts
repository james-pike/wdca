/** Site-wide facts in one place. */
export const SITE = {
  name: 'webdev.ca',
  url: 'https://webdev.ca',
  // TODO(owner): confirm the address enquiries should go to.
  email: 'hello@webdev.ca',
  description:
    'webdev.ca designs, builds, markets and hosts fast websites for Canadian businesses.',
};

/** The topics the header links to. Each is a page of its own at `href`, with the fuller
    version of the section the home page shows under `id`. Header links always go to the page. */
export const NAV = [
  { label: 'Work', id: 'work', href: '/work/', sub: 'Five areas of work, with examples' },
  { label: 'Speed', id: 'speed', href: '/speed/', sub: 'How every site stays fast' },
  { label: 'Process', id: 'process', href: '/process/', sub: 'Four steps from first call to launch' },
  { label: 'FAQ', id: 'questions', href: '/questions/', sub: 'Answers, grouped by subject' },
];

/** The line under each service's name, as on the hero's tabs. */
export const SERVICE_SUBS = ['Brand, pages, tokens', 'Sites, stores, portals', 'Search, content, email', 'Edge, domains, backups', 'Assistants, with limits'];

/** Pages of their own. */
export const PAGES = [
  { label: 'About', href: '/about/', sub: 'Who we are and what we hold to' },
  { label: 'Pricing', href: '/pricing/', sub: 'How projects are priced' },
  { label: 'Contact', href: '/contact/', sub: 'Write to us' },
];

/** Every home-page section, for the footer. */
export const SECTIONS = [
  { label: 'Work', href: '/#work' },
  { label: 'How it stays fast', href: '/#speed' },
  { label: 'Process', href: '/#process' },
  { label: 'Questions', href: '/#questions' },
];

export const SERVICES = ['Design', 'Development', 'Marketing', 'Hosting', 'AI'] as const;
