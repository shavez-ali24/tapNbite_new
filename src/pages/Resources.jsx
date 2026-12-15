import { brand, priceLabel } from '../data/knowledge.js';
import WorkflowExample from '../components/WorkflowExample.jsx';
import DemoLink from '../components/DemoLink.jsx';
import TableOrderTrial from '../components/TableOrderTrial.jsx';
import HelpContent from '../components/HelpContent.jsx'
import { contact, email } from '../data/contact.js';
import GuideActions from '../components/GuideActions.jsx';
import { lazy, useState } from 'react';
import { Link } from 'react-router-dom';
import { crumbs, lookup, posts, comparisons, origin } from '../data/catalog.js';
import { products } from '../data/products.js';
import { calculate, tools } from '../data/calculators.js';
import ContactForm from '../components/ContactForm.jsx';
import { track } from '../lib/analytics.js';
import Picture from '../components/Picture.jsx';

const LocationReview =
  import.meta.env.DEV || import.meta.env.MODE === 'review'
    ? lazy(() => import('./LocationReview.jsx'))
    : null;
function Cards({ items }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {items.filter(Boolean).map((p) => (
        <Link
          key={p.path}
          to={p.path}
          className="block rounded-3xl bg-white p-6 shadow-card ring-1 ring-orange-100 hover:ring-brand-500"
        >
          <strong className="text-lg text-brand-800">{p.title}</strong>
          <p className="mt-2 text-base">{p.description}</p>
        </Link>
      ))}
    </div>
  );
}
function Blog() {
  const [query, search] = useState(''),
    [category, filter] = useState(''),
    [page, jump] = useState(0);
  const results = posts.filter(
    (p) =>
      (!category || p.category === category) &&
      (p.title + p.description).toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <>
      <div data-clarity-mask="true" className="flex flex-wrap gap-3">
        <input
          type="search"
          aria-label="Search articles"
          placeholder="Search articles"
          onChange={(e) => {
            search(e.target.value);
            jump(0);
          }}
        />
        <select
          aria-label="Category"
          onChange={(e) => {
            filter(e.target.value);
            jump(0);
          }}
        >
          <option value="">All topics</option>
          {[...new Set(posts.map((p) => p.category))].map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>
      {results.length ? (
        <Cards items={results.slice(page * 3, page * 3 + 3)} />
      ) : (
        <p>No matching articles. Try another topic.</p>
      )}
      <div className="flex gap-5">
        {page > 0 && <button onClick={() => jump(page - 1)}>Previous</button>}
        {results.length > (page + 1) * 3 && <button onClick={() => jump(page + 1)}>Next articles</button>}
      </div>
      {posts.some((p) => p.published) && <a href="/feed.xml">RSS feed</a>}
    </>
  );
}
function Calculator({ p }) {
  const [result, show] = useState(''),
    [qr, setQR] = useState('');
  async function submit(e) {
    e.preventDefault();
    const values = [...new FormData(e.currentTarget).values()];
    if (p.kind === 'qr') {
      try {
        const url = new URL(values[0]);
        if (url.protocol !== 'https:' || url.username || url.password) throw Error();
        const { default: encoder } = await import('qrcode');
        setQR(await encoder.toDataURL(url.href, { width: 768, margin: 4 }));
        show(
          'Scan the preview on a second phone before printing. This code does not assign a table or host a menu.',
        );
        track('qr_generated');
      } catch {
        setQR('');
        show('Use a shorter public HTTPS link without login details.');
      }
      return;
    }
    const n = calculate(p, values);
    if (n === null) return show('Check the values. Use a positive divisor and follow the limits above.');
    show(n.toLocaleString('en-IN', { maximumFractionDigits: 2 }) + ' ' + p.unit);
    track('calculator_used');
  }
  return (
    <form
      data-clarity-mask="true"
      onSubmit={submit}
      onChange={() => {
        show('');
        setQR('');
      }}
      className="grid gap-5 rounded-3xl bg-white p-6 shadow-card"
    >
      <p>
        {p.fields
          ? 'Enter costs and sales in rupees. Use percentages from 0 to 100 and positive denominators. Break-even requires a variable cost below 100%.'
          : 'Use the full link to a menu you control.'}
      </p>
      {(p.fields || ['Menu URL']).map((f) => (
        <label className="grid gap-1" key={f}>
          {f}
          <input
            required
            name={f}
            type={p.fields ? 'number' : 'url'}
            step={p.fields ? 'any' : undefined}
            min={p.fields ? '0' : undefined}
            max={f === 'Open days' ? 31 : /percentage/.test(f) ? 100 : undefined}
          />
        </label>
      ))}
      <button className="action">{p.fields ? 'Calculate' : 'Generate QR code'}</button>
      <output aria-live="polite">{result}</output>
      {qr && (
        <a href={qr} download="menu-qr.png">
          <img width="256" height="256" src={qr} alt="Generated menu QR code" />
          Download PNG
        </a>
      )}
    </form>
  );
}
export default function Resources({ p }) {
  const article = p.kind === 'article';
  return (
    <main id="main" className="guide mx-auto max-w-5xl px-5 py-12 text-lg leading-relaxed text-slate-700">
      <nav aria-label="Breadcrumb" className="text-sm">
        {crumbs(p).map((c, i) =>
          c === p ? (
            <span key={c.path} aria-current="page">
              {p.title}
            </span>
          ) : (
            <span key={c.path}>
              <Link to={c.path}>{i ? c.title : 'Home'}</Link> /{' '}
            </span>
          ),
        )}
      </nav>
      <article className="space-y-7">
        {p.status === 'draft' && <strong>Editorial preview · Unpublished</strong>}
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink-900 md:text-6xl">
          {p.title}
        </h1>
        <p className="max-w-3xl text-xl">{p.description}</p>
        {(p.path === '/compare' || p.kind === 'comparison') && (
          <aside
            aria-label="Trademark disclosure"
            className="rounded-xl border border-orange-200 bg-white p-5 text-base"
          >
            <strong>Independent comparison by Tap N Bite.</strong> We sell one of the products discussed here.
            We use other companies’ names only to identify their products. All trademarks belong to their
            respective owners. These references imply no affiliation, endorsement, sponsorship or partnership
            with any vendor.
          </aside>
        )}
        {['guide','help'].includes(p.kind)&&<HelpContent page={p}/>}
        {p.path === '/resources' && (
          <>
            <Cards items={['/help','/tools', '/blog', '/compare', '/faq', '/locations'].map(lookup)} />
            <h2>Explore restaurant workflows</h2>
            <Cards items={products} />
          </>
        )}
        {p.path === '/request-demo' && (
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h2>Plan a walkthrough</h2>
              <p>
                Bring one difficult order and a sample menu. We can walk through setup, staff permissions and
                pricing. {brand.pricing} You can also email{' '}
                <a href={contact.mail}>{email}</a>.
              </p>
            </div>
            <ContactForm />
          </div>
        )}
        {p.path === '/tools' && <Cards items={tools} />}
        {['tool', 'qr'].includes(p.kind) && <Calculator key={p.path} p={p} />}
        {p.path === '/compare' && (
          <>
            <Cards items={comparisons} />
            <p>
              Ask for a written quote covering setup, training, optional equipment and ongoing charges. Record
              which tasks a server can complete without owner access.
            </p>
          </>
        )}
        {p.path === '/blog' && <Blog />}
        {p.path === '/locations' && LocationReview && <LocationReview />}
        {p.path === '/qr-code-ordering' && <div className="flex flex-wrap items-center gap-5">
          <Link to="/pricing">India · {priceLabel}</Link><DemoLink />
        </div>}
        {p.problem && <p>{p.problem}</p>}
        {p.path === '/qr-code-ordering' && <TableOrderTrial />}
        {p.example && <WorkflowExample name={p.example} />}
        {p.image && p.image !== 'logo' && (
          <Picture
            src={'/images/' + p.image + '.png'}
            alt={p.alt}
            className="w-full rounded-3xl shadow-card"
            priority
          />
        )}
        {p.steps && (
          <>
            <h2>{p.path === '/qr-code-ordering' ? 'How a table order reaches the kitchen' : 'Try it during a practice shift'}</h2>
            <ol className="list-decimal space-y-4 pl-6">
              {p.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </>
        )}
        {p.kind === 'comparison' && (
          <>
            <p>
              Sources checked on <time dateTime={p.reviewed}>{p.reviewed}</time>. This comparison uses
              published product information. We have not tested the two systems side by side.
            </p>
            <h2>How orders reach the kitchen</h2>
            <p>
              {p.claim} <a href={p.source}>{p.vendor} product information</a>
            </p>
            <p>
              <Link to="/features">Tap N Bite’s feature guide</Link> describes table-specific browser ordering
              and a kitchen screen with item notes.
            </p>
            <h2>What to check in a quote</h2>
            <p>
              {p.pricing} <a href={p.pricingSource}>{p.vendor} pricing</a>
            </p>
            <p>
              <Link to="/pricing">Tap N Bite pricing</Link> · {brand.pricing} Compare both quotes for the same period and number of restaurants.
            </p>
            <h2>A test for both demos</h2>
            <p>{p.test}</p>
          </>
        )}
        {article && (
          <>
            <p>
              {p.author} · {p.category} · {p.published && 'Published ' + p.published + ' · '}Updated{' '}
              {p.updated} · {Math.ceil(p.sections.flat().join(' ').split(/\s+/).length / 200)} min read
            </p>
            <nav aria-label="Contents">
              {p.sections.map(([h, , lang], i) => (
                <Link lang={lang} className="block" key={h} to={'#part-' + i}>
                  {h}
                </Link>
              ))}
            </nav>
            {p.sections.map(([h, t, lang], i) => (
              <section key={h} lang={lang}>
                <h2 id={'part-' + i}>{h}</h2>
                <p>{t}</p>
              </section>
            ))}
            <a href={'https://wa.me/?text=' + encodeURIComponent(origin + p.path)}>Share on WhatsApp</a>
            <h2>Keep reading</h2>
            <Cards items={posts.filter((a) => a !== p).slice(0, 2)} />
          </>
        )}
        {p.faq && (
          <>
            <h2>Frequently asked questions</h2>
            {p.faq.map(([q, a]) => (
              <details className="rounded-xl bg-white p-5" key={q}>
                <summary className="cursor-pointer font-bold">{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </>
        )}
        {p.kind==="product"&&<p><Link to="/help">Read setup and service instructions</Link></p>}
        {p.links && <Cards items={p.links.map(lookup)} />}
        {p.fields && (
          <p>
            Compare your estimate with actual results from the{' '}
            <Link to="/restaurant-analytics">sales dashboard</Link>.
          </p>
        )}
        {p.kind === 'qr' && <Link to="/qr-code-ordering">Explore ordering with table-specific codes</Link>}
      </article>
      <GuideActions path={p.path}/>
    </main>
  );
}
