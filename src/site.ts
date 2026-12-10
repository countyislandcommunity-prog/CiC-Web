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

import { GALLERY } from './gallery';

export const NAV = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'The County Islands', href: '/islands/' },
  { label: 'Issues', href: '/issues/' },
  { label: 'News', href: '/news/' },
  ...(GALLERY.length ? [{ label: 'Gallery', href: '/gallery/' }] : []),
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
  { slug: 'health-safety', title: 'Fire and Medical Services', tag: 'Fire and Medical Services', blurb: 'Reliable fire and Emergency Medical Services coverage for every home.' },
  { slug: 'tax-reform', title: 'Tax Reform', tag: 'Tax Reform', blurb: 'Clear answers about city sales tax charged to county island residents.' },
  { slug: 'water', title: 'Water', tag: 'Water', blurb: 'Dependable, fair water service.' },
  { slug: 'staying-a-county-island', title: 'Staying a County Island', tag: 'Annexation', blurb: 'Our choice, our voice.' },
];

export const TAGS = ['Fire and Medical Services', 'Tax Reform', 'Water', 'Annexation', 'Events', 'Community'];

// The 13 county islands. Used on the County Islands page (blocks and map) and in the forms.
export const ISLAND_LIST = [
  { n: 1, lat: 33.755, lng: -112.221, name: '303 Corridor', cross: 'the Loop 303 corridor, N. 75th Ave & W. Jomax Rd, north of Happy Valley Rd', region: 'Far North Peoria', focus: 'Enclosed residential pockets' },
  { n: 2, lat: 33.739, lng: -112.25, name: 'Jomax Rd / Lake Pleasant Rd', cross: 'W. Jomax Rd & Lake Pleasant Rd', region: 'Far North Peoria', focus: 'Fringe expansion zone' },
  { n: 3, lat: 33.7125, lng: -112.268, name: 'Happy Valley / Lake Pleasant', cross: 'N. Lake Pleasant Pkwy & W. Happy Valley Rd', region: 'North Peoria', focus: 'Large-lot transitional zoning' },
  { n: 4, lat: 33.698, lng: -112.2376, name: 'Pinnacle Peak / 83rd Corridor', cross: 'W. Pinnacle Peak Rd & N. 83rd Ave', region: 'North Peoria', focus: 'Arterial-adjacent parcels' },
  { n: 5, lat: 33.6835, lng: -112.2206, name: 'Deer Valley / 75th Pocket', cross: 'W. Deer Valley Rd & N. 75th Ave', region: 'North Peoria', focus: 'Industrial/commercial border' },
  { n: 6, lat: 33.669, lng: -112.2376, name: 'Beardsley / 83rd Pocket', cross: 'W. Beardsley Rd & N. 83rd Ave', region: 'North Peoria', focus: 'Semi-rural transition parcels' },
  { n: 7, lat: 33.6545, lng: -112.2291, name: 'Union Hills / 79th Island', cross: 'W. Union Hills Dr & N. 79th Ave', region: 'Central Peoria', focus: 'Classic enclosed county island enclave' },
  { n: 8, lat: 33.64, lng: -112.2465, name: 'Bell Road / 87th Pocket', cross: 'W. Bell Rd & N. 87th Ave', region: 'Central Peoria', focus: 'Commercial corridor custom homes' },
  { n: 9, lat: 33.6255, lng: -112.2112, name: 'Greenway / 71st Pocket', cross: 'W. Greenway Rd & N. 71st Ave', region: 'Central Peoria', focus: 'Densely surrounded residential cluster' },
  { n: 10, lat: 33.611, lng: -112.2554, name: 'Thunderbird / 91st Enclave', cross: 'W. Thunderbird Rd & N. 91st Ave', region: 'Central Peoria', focus: 'Loop 101 interface zone' },
  { n: 11, lat: 33.5965, lng: -112.2554, name: 'Cactus / 91st Pocket', cross: 'W. Cactus Rd & N. 91st Ave', region: 'South Peoria', focus: 'Municipal border transition zone' },
  { n: 12, lat: 33.582, lng: -112.2206, name: 'Peoria Ave / 75th Pocket', cross: 'W. Peoria Ave & N. 75th Ave', region: 'South Peoria', focus: 'Historic core proximity parcels' },
  { n: 13, lat: 33.5675, lng: -112.2376, name: 'Olive / 83rd Corridor', cross: 'W. Olive Ave & N. 83rd Ave', region: 'South Peoria', focus: 'Older homesteads ringed by suburbs' },
];

// Dropdown labels for the forms, e.g. "2. Jomax Rd / Lake Pleasant Rd (W. Jomax Rd & Lake Pleasant Rd)".
export const ISLANDS = ISLAND_LIST.map((i) => `${i.n}. ${i.name} (${i.cross})`);

// Checkbox options for "Which fire and medical services do you currently have?" (see /issues/fire-coverage-options/).
// Ways to help (matches the Nov 29, 2026 news post). Used on the Join and Contact forms and the Join page.
export const HELP_OPTIONS = [
  'Block Captain: reach out to neighbors, gather petition signatures, share information',
  'Newsletter updates',
  'Volunteer at events or offer my expertise',
  'Donate to help offset the costs of bringing the community together',
];

export const FIRE_SERVICES = [
  'Peoria Fire-Medical subscription (being phased out)',
  'Rural Metro Fire subscription',
  'Arizona Fire & Medical Authority (AFMA) / North County Fire & Medical',
  'Fee-for-service (billed by Peoria Fire-Medical if they respond)',
  'Not sure',
];

export const tagSlug = (t: string) => t.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
