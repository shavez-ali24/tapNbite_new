const examples = {
  'qr-dashboard': ['QR ordering', 'Table 7', 'Open the menu', 'Place a table order'],
  'flexible-order': ['Service options', 'Dine-in', 'Takeaway', 'Delivery intake'],
  'liveOrder-dashboard': ['Order queue', 'Table 7 · Pending', 'Takeaway · Completed', 'Table 3 · Cancelled'],
  'menue-dahboard': [
    'Menu availability',
    'Paneer tikka · Available',
    'Butter naan · Available',
    'Masala chai · Sold out',
  ],
  'revenue-dashborad': ['Sales review', 'Choose a date range', 'Check revenue', 'Review popular items'],
  'staff-dashboard': [
    'Staff access',
    'Server · Manage orders',
    'Administrator · Edit menu',
    'Administrator · View reports',
  ],
  kds: ['Kitchen ticket · Table 7', '1 × Paneer tikka', '2 × Butter naan', 'Note · No onion'],
  principles: [
    'Service checklist',
    'Scan from the seat',
    'Confirm the table number',
    'Check the kitchen ticket',
  ],
};
export default function WorkflowExample({ name }) {
  const [title, ...items] = examples[name];
  return (
    <figure className="rounded-3xl bg-ink-900 p-6 shadow-card sm:p-9">
      <figcaption className="text-xs font-semibold uppercase tracking-widest text-orange-300">
        Tap N Bite · Example
      </figcaption>
      <p className="mb-5 mt-2 font-display text-2xl font-bold text-white">{title}</p>
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-3 rounded-xl bg-white/10 p-4 text-base text-white">
            <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-orange-400" />
            {item}
          </li>
        ))}
      </ul>
    </figure>
  );
}
