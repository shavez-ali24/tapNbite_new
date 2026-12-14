import { products } from './products.js';
import { articles } from './articles.js';
import { tools } from './calculators.js';
export const previews = import.meta.env.DEV || import.meta.env.MODE === 'review';
export const staging = previews || import.meta.env.MODE === 'staging';
export const origin = import.meta.env.VITE_SITE_URL || 'https://tapnbite.com';
if (!staging && origin !== 'https://tapnbite.com') throw Error('Use staging mode for other domains');
export const posts = articles.filter((a) => previews || (a.status === 'published' && a.published));
for (const post of posts) {
  const product = products.find((p) => p.path === post.links[0]);
  Object.assign(post, { image: product.image, alt: product.alt });
}
const base = [
  ...(previews
    ? [
        [
          '/locations',
          'India location research',
          'Review draft regions and city names before planning any local business content.',
        ],
      ]
    : []),
  [
    '/',
    'TapnBite India | QR ordering for restaurants',
    'Let guests scan a menu and order at their table. Manage kitchen tickets, takeaway and live sales with Tap N Bite.',
  ],
  [
    '/features',
    'Tap N Bite features for restaurant teams',
    'Explore the table map, live order queue, kitchen display, menu editor and staff permissions with product screenshots.',
  ],
  [
    '/pricing',
    'Restaurant software pricing and setup',
    'See what the one-time setup covers and how Tap N Bite launch pricing works. Ask for a quote for your restaurant.',
  ],
  [
    '/about',
    'About Tap N Bite',
    'Meet the ideas behind Tap N Bite and learn how we approach digital ordering for busy restaurant teams.',
  ],
  [
    '/thank-you',
    'Thank you for your enquiry',
    'Return to the Tap N Bite website after sending a demo request.',
  ],
  ['/404', 'Page unavailable', 'Find restaurant software, pricing and resources from Tap N Bite.'],
  [
    '/request-demo',
    'Request a restaurant software demo',
    'Show us a typical order. Ask the team to demonstrate your menu, table layout and kitchen handoff and confirm setup costs.',
  ],
  [
    '/resources',
    'Restaurant resources',
    'Explore restaurant workflows, check your costs and prepare for a software demo with practical tools for owners.',
  ],
  [
    '/tools',
    'Free restaurant calculators and QR tools',
    'Calculate food costs, menu prices and break-even sales or create a QR code for your existing menu. All inputs stay on this device.',
  ],
  [
    '/compare',
    'Compare restaurant ordering software',
    'Check how each product treats menu changes, table identity and kitchen tickets. Use the same test order with each vendor.',
  ],
  [
    '/faq',
    'Restaurant ordering questions',
    'Find answers about guest devices, opening hours, staff access and getting a Tap N Bite setup quote.',
  ],
  ...(posts.length
    ? [
        [
          '/blog',
          'Restaurant operations articles',
          'Read field exercises for restaurant managers on service, reporting, menu checks and software selection.',
        ],
      ]
    : []),
].map(([path, title, description]) => ({ path, title, description }));
base.find((p) => p.path === '/faq').faq = [
  [
    'Can I keep paper menus?',
    'Yes. Keep copies available for guests who prefer them or have no connection. Agree how the server will communicate verbal orders to the kitchen.',
  ],
  [
    'Can guests place orders after closing?',
    'Mark the restaurant closed to block new orders while keeping the menu visible.',
  ],
  ['Who can view revenue?', 'Sales reports are for administrators. Staff accounts can update orders.'],
  [
    'What will setup cost?',
    'The team confirms the one-time charge during the demo. The software is free to run during launch. See Pricing for what is included.',
  ],
];
export const comparisons = __VERIFIED_COMPARISONS__;
export const pages = [...base, ...products, ...tools, ...comparisons, ...posts];
export const lookup = (path) => pages.find((p) => p.path === path);
export const indexable = (p) =>
  !['/thank-you', '/404'].includes(p.path) && p.status !== 'draft' && p.path !== '/locations';
export const redirects = {
  '/digital-menu': '/qr-menu',
  '/contactless-ordering': '/qr-code-ordering',
  '/restaurant-sales-report': '/restaurant-analytics',
  '/kitchen-order-management': '/kitchen-display-system',
  '/contact': '/request-demo',
  '/restaurant-software-pricing': '/pricing',
};
export function crumbs(p) {
  const parent = '/' + p.path.split('/')[1];
  return p.path === '/'
    ? [p]
    : [lookup('/'), ...(parent !== p.path && lookup(parent) ? [lookup(parent)] : []), p];
}
