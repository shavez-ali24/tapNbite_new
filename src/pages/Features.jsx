import Seo from '../components/Seo.jsx';
import AnimatedText from '../components/AnimatedText.jsx';
import TableFloorDemo from '../components/TableFloorDemo.jsx';
import { Badge, CheckItem, CtaBanner, ScreenshotFrame } from '../components/ui.jsx';

const BLOCKS = [
  {
    number: '01',
    kicker: 'Floor Overview',
    title: 'Live Table View of Your Entire Floor',
    body: 'Switch from the order list to a live table map and see your whole venue at a glance—which tables are free, which are seated, and which are ready to be billed—without walking the floor to check.',
    image: '/images/Live-table.png',
    alt: 'Live Table View',
    imageFirst: true,
    legend: [
      { label: 'Available', pill: 'bg-slate-100 text-slate-600', dot: 'bg-slate-400' },
      { label: 'Occupied', pill: 'bg-brand-100 text-brand-700', dot: 'bg-brand-500' },
      { label: 'Billed', pill: 'bg-emerald-100 text-emerald-700', dot: 'bg-emerald-500' },
    ],
    points: [
      'Colour-coded status for every table: available, occupied, or billed',
      'Organise tables by section—indoor, outdoor, or rooms',
      'See how long each table has been seated and its running total',
      'Edit an order, print the bill, or move a table straight from the map',
    ],
  },
  {
    number: '02',
    kicker: 'Core Feature',
    title: 'QR Code Ordering at Every Table',
    body: 'Each table gets its own QR code. When a guest scans, we know exactly which table the order is coming from—no manual notes, no confusion, no shouting across the dining room.',
    image: '/images/qr-dashboard.png',
    alt: 'QR Code Ordering',
    imageFirst: false,
    points: [
      'Unique QR code for each table or pickup area',
      'Guest sees live, up-to-date menu & availability',
      'No need to install any app – opens in browser',
      'Fewer mistakes and less back-and-forth with staff',
    ],
  },
  {
    number: '03',
    kicker: 'Flexible Control',
    title: 'Flexible Order Types You Can Switch On and Off',
    body: 'Decide how you want to serve customers: dine-in, takeaway, delivery, or a combination. You are always in control of which order types are available.',
    image: '/images/flexible-order.png',
    alt: 'Flexible Order Types',
    imageFirst: true,
    points: [
      'Offer eat here, takeaway, and delivery from one screen',
      'Turn each option on or off in seconds',
      'Automatically show only the options you support',
      'Reduce confusion for guests and staff',
    ],
  },
  {
    number: '04',
    kicker: 'Real-Time Updates',
    title: 'Live Order Management with Clear Statuses',
    body: 'As soon as a guest places an order, it appears in your admin panel with a clear status. Your team can focus on preparation instead of chasing tickets.',
    image: '/images/liveOrder-dashboard.png',
    alt: 'Live Order Management',
    imageFirst: false,
    points: [
      'Notification bell for every new incoming order',
      'Simple status flow: pending → completed or cancelled',
      'Track open orders by table or order number',
      'Perfect for both front of house and kitchen teams',
    ],
  },
  {
    number: '05',
    kicker: 'Full Control',
    title: 'Full Control of Your Digital Menu',
    body: "Your menu is always under your control. Update items, change prices, or turn dishes off when they're out of stock—all from the admin panel.",
    image: '/images/menue-dahboard.png',
    alt: 'Menu Management',
    imageFirst: true,
    points: [
      'Add, edit, and remove items with just a few clicks',
      'Group dishes into categories like Starters, Mains, Desserts',
      'Highlight specials or bestsellers',
      'Instant updates across all guest devices',
    ],
  },
  {
    number: '06',
    kicker: 'Analytics & Insights',
    title: 'Sales Analytics That Make Sense',
    body: 'Understand how your restaurant is performing with simple, visual reporting. No need to export spreadsheets or build your own dashboards.',
    image: '/images/revenue-dashborad.png',
    alt: 'Sales Analytics',
    imageFirst: false,
    points: [
      'Filter revenue by day, week, month, year, or all time',
      'Spot patterns such as busiest days and top-selling items',
      'Use charts to explain performance to partners',
      'Export or screenshot reports to share with your team',
    ],
  },
  {
    number: '07',
    kicker: 'Team Management',
    title: 'Staff Roles Designed for Busy Teams',
    body: 'Give your team access to the tools they need, and nothing more. Protect sensitive information while keeping operations smooth.',
    image: '/images/staff-dashboard.png',
    alt: 'Staff Management',
    imageFirst: true,
    points: [
      'Create staff accounts for order handling',
      'Staff can manage and update order statuses',
      'They cannot change restaurant settings or menu design',
      'Revenue and analytics stay visible only to admins',
    ],
  },
  {
    number: '08',
    kicker: 'Kitchen Display',
    title: 'Kitchen Display System for Faster Prep',
    body: 'Send orders straight to the kitchen on a dedicated screen. Your back-of-house team sees what to cook, in what order, and when items are ready—without paper tickets or missed chits.',
    image: '/images/kds.png',
    alt: 'Kitchen Display System',
    imageFirst: false,
    points: [
      'Large, readable tickets optimized for busy kitchens',
      'Clear item breakdowns, modifiers, and special requests',
      'Status updates so front-of-house knows when food is ready',
      'Works alongside your existing QR and admin order flow',
    ],
  },
];

function FeatureBlock({ block }) {
  const copy = (
    <div className={block.imageFirst ? 'order-1 lg:order-2' : ''} data-reveal="right">
      <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-brand-200/70 bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700">
        <span className="font-display text-xs font-bold tracking-widest text-brand-500">{block.number}</span>
        <span className="h-3 w-px bg-brand-300" />
        {block.kicker}
      </div>
      <AnimatedText
        as="h2"
        className="mb-6 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900"
        text={block.title}
      />
      <p className="mb-7 text-lg leading-relaxed text-slate-600">{block.body}</p>
      {block.legend && (
        <div className="mb-7 flex flex-wrap gap-2">
          {block.legend.map((item) => (
            <span
              key={item.label}
              className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${item.pill}`}
            >
              <span className={`h-2 w-2 rounded-full ${item.dot}`} /> {item.label}
            </span>
          ))}
        </div>
      )}
      <ul className="space-y-3.5">
        {block.points.map((point) => (
          <CheckItem key={point}>{point}</CheckItem>
        ))}
      </ul>
    </div>
  );

  const shot = (
    <ScreenshotFrame
      src={block.image}
      alt={block.alt}
      reveal="left"
      order={block.imageFirst ? 'order-2 lg:order-1' : ''}
    />
  );

  return (
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      {block.imageFirst ? (
        <>
          {shot}
          {copy}
        </>
      ) : (
        <>
          {copy}
          {shot}
        </>
      )}
    </div>
  );
}

export default function Features() {
  return (
    <main id="main">
      <Seo
        title="Features – Tap N Bite QR Restaurant Ordering"
        description="Explore Tap N Bite features: QR code table ordering, live order management, live table view, menu control, sales analytics, staff permissions, and more."
        keywords="Tap N Bite features, QR code table ordering, restaurant order management, live kitchen display, live table view, restaurant table management, table status available occupied billed, digital menu management, restaurant sales analytics, staff roles restaurant, inventory restaurant software, flexible order types, eat in takeaway delivery, restaurant dashboard, QR ordering system, table QR codes"
      />

      {/* Page hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-cream to-red-50/70 pt-20 pb-16">
        <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-[0.35]" />
        <div className="pointer-events-none absolute -right-20 -top-10 h-80 w-80 rounded-full bg-brand-300/25 blur-3xl animate-blob" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl animate-fade-up">
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-brand-200/80 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-700 shadow-sm backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
              Product Tour
            </div>
            <AnimatedText
              as="h1"
              className="mb-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.08] tracking-tight text-slate-900"
              text="Built for Modern,"
              highlight="Fast-Moving Restaurants"
              highlightClassName="text-gradient animate-gradient-x"
              immediate
              delay={0.15}
            />
            <p className="text-xl leading-relaxed text-slate-600">
              Tap N Bite brings your entire ordering flow into one place: from QR code scan to completed order, with full
              control for restaurant owners.
            </p>
          </div>
        </div>
      </section>

      {/* Live floor widget — the table view, actually running */}
      <section className="relative overflow-hidden border-y border-orange-100/70 bg-gradient-to-b from-white to-orange-50/40 py-20">
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-9 text-center" data-reveal="">
            <Badge className="mb-5">Try it</Badge>
            <AnimatedText
              as="h2"
              className="mb-3 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900"
              text="A Service, Sped Up"
            />
            <p className="mx-auto max-w-2xl text-lg text-slate-600">
              Tables fill, get billed and turn over — exactly what your floor map does during a rush.
            </p>
          </div>
          <div data-reveal="scale">
            <TableFloorDemo />
          </div>
        </div>
      </section>

      {/* Feature blocks */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-28 lg:space-y-32">
          {BLOCKS.map((block) => (
            <FeatureBlock key={block.number} block={block} />
          ))}
        </div>
      </section>

      {/* Inventory coming soon */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 to-red-50 py-24">
        <div className="pointer-events-none absolute inset-0 bg-dot-pattern opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center" data-reveal="">
            <Badge className="mb-6" ping>
              Coming Soon
            </Badge>
            <h2 className="mb-6 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Inventory That Connects to Your Sales
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-slate-600">
              We're working on a simple inventory module that connects each sale to the ingredients used, so you can stay
              on top of stock without complex software.
            </p>
          </div>
          <div className="mx-auto max-w-4xl" data-reveal="scale">
            <div className="overflow-hidden rounded-[1.5rem] border-8 border-white shadow-2xl">
              <img src="/images/inventory-ui.png" alt="Inventory Module" className="w-full h-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CtaBanner
            title="Start with Tap N Bite for Free Today"
            body="Set up your restaurant, add your menu, and go live with QR ordering in less time than it takes to finish a lunch rush."
            ctaLabel="View Pricing & Get Started"
            ctaTo="/pricing"
          />
        </div>
      </section>
    </main>
  );
}
