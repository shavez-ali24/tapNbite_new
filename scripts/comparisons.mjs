// Only reviewed records go into the client and SSR builds. Keep research leads in docs/seo.
const records = [
  {
    vendor: 'Petpooja',
    status: 'verified',
    reviewed: '2026-12-15',
    domain: 'www.petpooja.com',
    title: 'TapnBite vs Petpooja for QR table ordering',
    description:
      'Follow a table order from the guest’s phone to the kitchen and check which ordering and display features your quote includes.',
    claim:
      'Petpooja describes a guest scanning a table code and confirming the order with a one-time password. Its point-of-sale system then sends the order ticket to the kitchen.',
    source: 'https://www.petpooja.com/poss/scan-and-order',
    pricing:
      'Petpooja lists QR ordering and a kitchen display in both Growth and Scale under Operations Manager. The listed prices exclude tax. Ask which plan, billing period and equipment apply to your outlet.',
    pricingSource: 'https://www.petpooja.com/poss/pricing',
    test: 'Order a starter, then add a second dish from the same table. Ask the kitchen team to identify each round and show where the table number appears. Check which steps require a phone confirmation.',
  },
  {
    vendor: 'Restroworks',
    status: 'verified',
    reviewed: '2026-12-15',
    domain: 'www.restroworks.com',
    title: 'TapnBite vs Restroworks for kitchen orders and inventory',
    description:
      'Check how table orders reach the kitchen, which inventory functions are documented and what to confirm before requesting a quote.',
    claim:
      'Restroworks lists QR ordering, kitchen displays and inventory management among its products. Check which modules are included in the proposed setup.',
    source: 'https://www.restroworks.com/llm-info/',
    pricing:
      'Restroworks prepares a quote based on the modules selected, the number of locations and the equipment that can be reused.',
    pricingSource: 'https://www.restroworks.com/pricing/',
    test: 'Ask the team to cancel one dish after sending it to the kitchen. Check what the cook sees and whether any stock record changes. Tap N Bite lists ingredient inventory as a planned feature. If automatic stock updates are essential, ask for a live demonstration before deciding.',
  },
];

export function verifiedComparisons(
  candidates = records,
  today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Kolkata' }),
) {
  return candidates
    .filter((c) => {
      if (c.status !== 'verified' || !/^\d{4}-\d\d-\d\d$/.test(c.reviewed) || c.reviewed > today)
        return false;
      const date = new Date(c.reviewed);
      if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== c.reviewed) return false;
      if (
        ![c.vendor, c.title, c.description, c.claim, c.pricing, c.test].every(
          (s) => typeof s === 'string' && s.trim(),
        )
      )
        return false;
      if (!/^[a-z0-9]+$/i.test(c.vendor) || !c.title.includes(c.vendor)) return false;
      return [c.source, c.pricingSource].every((link) => {
        try {
          const url = new URL(link);
          return (
            url.protocol === 'https:' &&
            url.hostname === c.domain &&
            !url.username &&
            !url.password &&
            !url.search &&
            !url.hash
          );
        } catch {
          return false;
        }
      });
    })
    .map(({ vendor, title, description, claim, source, pricing, pricingSource, test, reviewed }) => ({
      kind: 'comparison',
      path: '/compare/tapnbite-vs-' + vendor.toLowerCase(),
      vendor,
      title,
      description,
      claim,
      source,
      pricing,
      pricingSource,
      test,
      reviewed,
      links: ['/qr-code-ordering', '/kitchen-display-system'],
    }));
}
