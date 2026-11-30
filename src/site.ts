// Site-wide settings. Fill in bracketed placeholders before launch.
export const SITE = {
  name: 'County Island Community',
  short: 'CIC',
  domain: 'countyislandcommunity.com',
  email: 'countyislandcommunity@gmail.com',
  phone: 'Coming soon',
  mail: '8715 W. Calle Lejos, Peoria, AZ 85383',
  // Leave href out to show a group by name only (no link).
  social: [
    { label: 'Facebook group', href: 'https://www.facebook.com/groups/1141649238722590/' },
    { label: 'Nextdoor group', href: 'https://nextdoor.com/g/5n1rpj06m/' },
  ] as { label: string; href?: string }[],
  // Google Apps Script web app that writes form submissions to the CIC Google Sheet
  // (docs/forms-setup.md). PUBLIC_FORM_ENDPOINT in Vercel overrides it.
  formHandler: (import.meta.env.PUBLIC_FORM_ENDPOINT as string | undefined) ||
    'https://script.google.com/macros/s/AKfycbyoIDgHLJQBHoMN4nt-uWdyd8e5MGBTT1l3CEddNJjrJAvKDxU1wsqMZ3--uVKbHNkA/exec',
  privacyPolicy: '[PRIVACY POLICY LINK]',
  dues: '[DUES OR FEE INFO]',
  newsletterFrequency: '[NEWSLETTER FREQUENCY]',
  meeting: {
    date: '[NEXT MEETING DATE]',
    time: '[MEETING TIME]',
    location: '[MEETING LOCATION]',
  },
};

export const NAV = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'The Islands', href: '/islands/' },
  { label: 'Issues', href: '/issues/' },
  { label: 'News', href: '/news/' },
  { label: 'FAQ', href: '/faq/' },
  { label: 'Contact', href: '/contact/' },
];

// Alert bar above the header. It hides itself after `until` (end of that day, Arizona time),
// and visitors can close it. Set `text: ''` to turn it off.
export const ANNOUNCEMENT = {
  text: "Join us Saturday, Nov. 7 at the farmers market across from Campbell's restaurant to talk about the issues affecting the county islands.",
  short: "Join us Sat., Nov. 7 at the farmers market across from Campbell's.",
  linkText: 'Learn more',
  href: '/get-involved/',
  until: '2026-11-07',
};

// tag: the news tag whose posts are listed on the issue page.
export const ISSUES = [
  { slug: 'health-safety', title: 'Health & Safety', tag: 'Health & Safety', blurb: 'Reliable fire and EMS coverage for every home.' },
  { slug: 'tax-reform', title: 'Tax Reform', tag: 'Tax Reform', blurb: 'Clear answers about city sales tax charged to island residents.' },
  { slug: 'water', title: 'Water', tag: 'Water', blurb: 'Dependable, fair water service.' },
  { slug: 'staying-a-county-island', title: 'Staying a County Island', tag: 'Annexation', blurb: 'Our choice, our voice.' },
];

export const TAGS = ['Health & Safety', 'Tax Reform', 'Water', 'Annexation', 'Events', 'Community'];

export const ISLANDS = Array.from({ length: 13 }, (_, i) => `Island ${i + 1}`);

export const tagSlug = (t: string) => t.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
