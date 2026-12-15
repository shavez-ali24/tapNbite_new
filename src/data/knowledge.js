// Reviewed against Features.jsx, Pricing.jsx and docs/seo/25-FEATURE-VERIFICATION.csv.
// Only public product facts belong here. Keep sales prompts and lead data separate.
import { email } from './contact.js';
export const annualPrice = '₹9,999';
export const monthlyPrice = '₹999';
export const priceLabel = `${annualPrice} per year or ${monthlyPrice} per month per restaurant`;
export const quoteTerms = 'Ask for a written quote confirming whether setup is included and how taxes apply.';
export const brand = {
  name: 'Tap N Bite',
  alternateName: 'TapnBite',
  url: 'https://tapnbite.com',
  email,
  reviewed: '2026-12-15',
  description:
    'Tap N Bite is browser-based restaurant software for QR table ordering, digital menus, kitchen tickets, live table status and sales reports.',
  pricing: `In India, Tap N Bite costs ${priceLabel}. ${quoteTerms}`,
};
export const capabilities = [
  ['QR table ordering', 'Guests scan a table code and order in their phone browser.', '/qr-code-ordering'],
  ['Menu editing', 'An administrator can edit prices, group dishes and hide sold-out items.', '/qr-menu'],
  [
    'Table view',
    'The floor view shows available, occupied and billed tables by section.',
    '/table-management',
  ],
  [
    'Order tracking',
    'Staff can find orders by table or number and update their status.',
    '/restaurant-order-management',
  ],
  [
    'Kitchen display',
    'The kitchen can read ticket items, modifiers and special requests.',
    '/kitchen-display-system',
  ],
  [
    'Service types',
    'Dine-in, takeaway and delivery intake can be enabled separately.',
    '/takeaway-ordering-system',
  ],
  [
    'Staff access',
    'Staff can handle orders while administrators keep control of settings and revenue reports.',
    '/restaurant-staff-management',
  ],
  [
    'Sales reporting',
    'Owners can filter revenue by period and review top-selling dishes.',
    '/restaurant-analytics',
  ],
].map(([name, answer, path]) => ({ name, answer, path }));
export const faq = [
  ['What is TapnBite?', brand.description],
  ['How much does Tap N Bite cost?', brand.pricing],
  [
    'Do customers need to install an app?',
    capabilities[0].answer + ' Keep paper copies available for guests who prefer them or cannot connect.',
  ],
  [
    'Can a cafe use just takeaway?',
    'Yes. Enable takeaway and leave the other order types off. Test a pickup order before opening the counter.',
  ],
  [
    'Can guests order after closing?',
    'Mark the restaurant closed to block new orders while keeping the menu visible.',
  ],
  ['Who can view revenue?', capabilities[6].answer],
  [
    'Can I track ingredient stock today?',
    'Ingredient inventory is listed as a planned feature. Use a separate stock record for now.',
  ],
  [
    'Is accepting delivery orders the same as dispatching riders?',
    'No. Delivery intake is an order option. Confirm any dispatch or courier requirements separately before buying.',
  ],
  [
    'What should I prepare for a demo?',
    'Bring a sample menu, your section and table labels and one difficult order. Ask the team to show it from scan to kitchen and confirm setup and tax terms.',
  ],
];
export const guides = [
  [
    'first-service',
    'How do I set up QR ordering for the first shift?',
    'Start with one section. Match each printed code to a physical table and confirm that a test order reaches the correct ticket before printing the full set.',
    [
      [
        'What should I prepare first?',
        'Add the restaurant profile and a short menu. Use a distinct label for each table. If two areas have a table 3, label them Terrace 3 and Hall 3 on your floor sketch and signs.',
      ],
      [
        'How do I check the codes?',
        'Scan each card while sitting at the table. Use a practice order agreed with the kitchen. A second staff member should read back the table label, dish and quantity without seeing the card. Correct any mismatch before seating guests.',
      ],
      [
        'What if the menu opens but an order cannot be placed?',
        'Check whether the restaurant is marked closed and whether the intended service type is enabled. Try a second connection. If the issue persists, take the order verbally and check for an existing ticket before submitting another.',
      ],
    ],
    ['/qr-code-ordering', '/table-management', '/tools/qr-code-generator'],
  ],
  [
    'menu-changes',
    'How do I update a digital menu during service?',
    'An administrator can change a dish price or switch an unavailable dish off. Confirm the guest view on a second device before telling the floor team that the change is live.',
    [
      [
        'What should I do when a dish sells out?',
        'Check orders already accepted with the kitchen first. Hide the item in the menu editor and scan a table code again. Contact any guest whose accepted order needs a substitution.',
      ],
      [
        'How can I reduce confusion over portions?',
        'Give each portion an explicit name and price. Ask someone to find the cost of one full plate and two half plates from a phone. If they need help, revise the wording.',
      ],
      [
        'Do I need a new QR card?',
        'First check where the current code points. An editable menu can change at the same address. A printed static code still opens its original URL. Reprint and retest if that destination changes.',
      ],
    ],
    ['/qr-menu', '/tools/menu-pricing-calculator', '/help/first-service'],
  ],
  [
    'ticket-handover',
    'How should staff hand off dine-in and takeaway tickets?',
    'Use the table label for seated guests and the order number for pickup. Assign one person to check the destination and special requests before a dish leaves the pass.',
    [
      [
        'What can the kitchen see?',
        capabilities[4].answer +
          ' Ask a cook to identify the item with the modification and read the note aloud before starting.',
      ],
      [
        'How do we avoid handing out the wrong bag?',
        'Rehearse two identical sandwiches, one for pickup and one for a table. Put the pickup number on the bag. Confirm the number at handover and check the table label on the plate.',
      ],
      [
        'When should staff mark a ticket complete?',
        'Agree on one milestone such as handover. At shift change, review every pending order with the incoming lead. Confirm cancellations with the kitchen separately so preparation does not continue.',
      ],
    ],
    ['/qr-code-ordering', '/kitchen-display-system', '/takeaway-ordering-system', '/restaurant-order-management'],
  ],
  [
    'closing-checks',
    'How do I close service and check restaurant sales?',
    'Mark the restaurant closed to stop new orders. Check pending tickets, then compare the sales period with collections for the same time window.',
    [
      [
        'Can a server close tickets without seeing revenue?',
        capabilities[6].answer + ' Use a staff login for handover and an administrator login for reporting.',
      ],
      [
        'What should I compare at the end of a shift?',
        'For example, if your net sales record shows ₹8,000 and independent cash and digital records total ₹7,850, investigate the ₹150 difference. Compare discounts, refunds and the midnight cutoff. Avoid subtracting refunds twice.',
      ],
      [
        'Can the sales chart tell me what to reorder?',
        'It can show popular items. Write down portions sold, recipe quantities, waste and stock on hand separately. Ingredient inventory is planned. A top-selling item alone does not establish the order quantity.',
      ],
    ],
    ['/restaurant-analytics', '/tools/restaurant-daily-sales-calculator', '/restaurant-staff-management'],
  ],
  [
    'buying-checks',
    'How should I compare restaurant software quotes?',
    'Ask both suppliers to quote the same outlet count, order volume, equipment and support period. Keep unquoted items open until you have a written answer.',
    [
      [
        'Which setup tasks should I discuss?',
        'Ask about menu setup, table codes, floor mapping and a staff walkthrough. Bring a sample menu and check which tasks you will maintain after setup.',
      ],
      ['How much does Tap N Bite cost in India?', brand.pricing],
      [
        'How do I compare the first year?',
        'List setup and required equipment once. Add the recurring and usage charges that apply to each month. Check whether the quote includes taxes and setup. Run a second calculation for peak months before deciding.',
      ],
      [
        'What should be demonstrated before I choose?',
        'Test one table move, a sold-out item and a kitchen note. If tax invoices, payment processing, courier dispatch or a particular integration are essential, ask for separate evidence. Do not assume those functions from a QR ordering demo.',
      ],
    ],
    ['/pricing', '/compare', '/tools/restaurant-software-cost-calculator'],
  ],
].map(([slug, title, description, sections, links]) => ({
  kind: 'guide',
  path: '/help/' + slug,
  title,
  description,
  sections,
  links,
  updated: brand.reviewed,
}));
export const help = {
  path: '/help',
  title: 'Tap N Bite restaurant software help',
  description:
    'Find setup instructions, menu checks, kitchen handover examples and buying questions for restaurant owners.',
  kind: 'help',
};
