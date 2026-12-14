// Editorial previews remain outside the live catalogue until explicitly published.
export const articles = [
  [
    'menu-check',
    'How to test a QR menu before printing every table card',
    'Menu design',
    'A one-table test for phone readability, sold-out dishes and table routing. Includes a short Hindi checklist for the opening shift.',
    '/qr-menu',
    [
      [
        'Print one proof',
        'Use the same stock and finish as the final card. Put it under the dimmest light in the room. Try a basic phone and a second phone with Wi-Fi off. Record whether the camera sees the code, whether the page loads and whether the menu is legible. Each failure needs a different fix.',
      ],
      [
        'Check a real decision',
        'Ask someone to choose between two sizes of the same dish. Can they tell which price belongs to which size without asking a server? Put the size beside the dish name. Switch off one item in the editor and check a fresh scan before restoring it.',
      ],
      [
        'Trace the ticket',
        'In a test session, submit one item and check the table label at the pass. Swap two printed cards deliberately and repeat. This demonstrates why the closing team should return signs by label, even if the cards look identical. Keep a map of sign locations and recheck after a layout change.',
      ],
      [
        'शिफ्ट शुरू करने से पहले',
        'हर मेज़ पर बैठकर कोड स्कैन करें। मेन्यू में आज के दाम देखें। जो पकवान खत्म हो गया है, उसे हटाकर फिर से जाँचें। एक परीक्षण ऑर्डर भेजें और रसोई में मेज़ का नंबर मिलाएँ। अगर फ़ोन पर मेन्यू न खुले तो ग्राहक को छपा हुआ मेन्यू दें।',
        'hi',
      ],
    ],
  ],
  [
    'rush-hour',
    'A restaurant rush-hour handover that catches missed orders',
    'Operations',
    'Run a ten-minute rehearsal for simultaneous dine-in and pickup orders, then use one handover sheet to measure mistakes.',
    '/kitchen-display-system',
    [
      [
        'Before the queue forms',
        'Assign three responsibilities by name. One person acknowledges new tickets, one checks plates against notes and one confirms handoff. A small team can share roles, but two people should never assume the other has checked a ticket.',
      ],
      [
        'Rehearse an interruption',
        'Send the same sandwich to a table and to a pickup point. Add a separate request to one. Interrupt the server with a table move. Ask the server to point to the ticket, identify its destination and repeat the note. If they rely on memory, stop and change the label or handoff rule.',
      ],
      [
        'Use a four-column log',
        'Write down order number, time received, time handed over and reason for any correction. Keep guest names off the sheet. For 40 orders and three corrected tickets the correction rate is 3 ÷ 40 × 100 = 7.5%. Count each affected ticket once.',
      ],
      [
        'Review the next comparable shift',
        'Sort delays into waiting to be seen, waiting for prep and waiting at the pass. Test one change in the largest group. Compare the same day and meal period next week and record changes in staffing or party size.',
      ],
    ],
  ],
  [
    'daily-sales',
    'How to reconcile daily restaurant sales before closing',
    'Reporting',
    'Use a worked example to separate sales, refunds and payments and investigate a difference without overwriting the day’s records.',
    '/restaurant-analytics',
    [
      [
        'Agree on a cutoff',
        'Write the service window at the top of the sheet. For a dinner shift ending after midnight, check which calendar date each report uses. Keep open tables separate from completed orders until you decide how to carry them forward.',
      ],
      [
        'Build the expected total',
        'Suppose completed tickets total ₹18,400 before discounts. Deduct ₹400 in discounts and ₹300 in refunds to reach ₹17,700. If your report is already net, skip those deductions. Match tax and tip treatment on both sides before comparing.',
      ],
      [
        'Count receipts independently',
        'In this example cash is ₹5,200 and digital receipts are ₹12,300. Total collections are ₹17,500, leaving ₹200 to explain. Compare transaction references and timing. A delayed settlement and an unpaid ticket need different follow-up.',
      ],
      [
        'Record the exception',
        'Keep the original totals. Write the difference, next check and responsible person in a closing log. Check the next settlement before closing the exception. Use several comparable evenings for prep planning and separate cost records for profitability.',
      ],
    ],
  ],
  [
    'buying-checklist',
    'How to choose restaurant software with a live demo',
    'Buying guide',
    'Compare two vendors using the same order, the same staff roles and a written first-year cost worksheet.',
    '/restaurant-management-software',
    [
      [
        'Bring a difficult order',
        'Choose one dish with two portions and a frequently requested change. Bring a floor sketch and a sample bill with customer details removed. Ask each vendor to start with an empty table and show every step through handoff.',
      ],
      [
        'Score evidence',
        'Make three columns labelled shown, promised and missing. Ask a server to move the table and find the ticket without help. Ask an owner to hide a dish and check staff permissions. Keep a promise in the middle column until you can repeat it.',
      ],
      [
        'Price the same period',
        'Add setup, any required equipment, twelve months of recurring charges and expected variable fees. Ask what happens after introductory terms end. For a seasonal business repeat the calculation using peak order volume. Keep unknown charges blank and ask for a written quote.',
      ],
      [
        'Set a decision rule',
        'List must-have workflows before the second demo. If a required bill layout or integration was never demonstrated, schedule that test before signing. Pick one section for a trial and agree who can reverse the change if service slows.',
      ],
    ],
  ],
].map(([slug, title, category, description, product, sections]) => ({
  path: '/blog/' + slug,
  title,
  category,
  description,
  links: [product],
  sections,
  kind: 'article',
  author: 'Tap N Bite',
  updated: '2026-12-15',
  status: 'draft',
  published: null,
}));
