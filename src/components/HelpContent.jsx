import { Link } from 'react-router-dom';
import { brand, capabilities, guides } from '../data/knowledge.js';
export default function HelpContent({ page }) {
  return (
    <>
      {page.kind === 'help' ? (
        <>
          <h2>Which task are you working on?</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {guides.map((g) => (
              <Link
                className="block rounded-2xl bg-white p-5 shadow-card hover:ring-1 hover:ring-orange-300"
                key={g.path}
                to={g.path}
              >
                <h3 className="font-display text-xl font-semibold text-brand-800">{g.title}</h3>
                <p className="mt-2 text-base">{g.description}</p>
              </Link>
            ))}
          </div>
          <h2>What does Tap N Bite do?</h2>
          <p>{brand.description}</p>
          <dl className="divide-y divide-orange-100">
            {capabilities.map((c) => (
              <div key={c.path} className="py-4">
                <dt>
                  <Link to={c.path}>{c.name}</Link>
                </dt>
                <dd>{c.answer}</dd>
              </div>
            ))}
          </dl>
          <h2>What does it cost?</h2>
          <p>
            {brand.pricing} <Link to="/pricing">Check setup inclusions</Link>.
          </p>
          <p>
            <Link to="/faq">More owner questions</Link> · <a href="/help.xml">Subscribe to the help feed</a>
          </p>
        </>
      ) : (
        <>
          <nav aria-label="On this page">
            {page.sections.map(([q], i) => (
              <Link key={q} className="block py-1" to={'#answer-' + (i + 1)}>
                {q}
              </Link>
            ))}
          </nav>
          {page.sections.map(([q, a], i) => (
            <section key={q}>
              <h2 id={'answer-' + (i + 1)}>{q}</h2>
              <p>{a}</p>
            </section>
          ))}
          {page.path === '/help/first-service' && (
            <section lang="hi">
              <h2>पहली शिफ़्ट से पहले क्या जाँचें?</h2>
              <p>
                हर मेज़ से कोड स्कैन करें। परीक्षण के लिए एक ऑर्डर भेजें। रसोई से मेज़ का नंबर और पकवान का नाम पूछें। नंबर गलत हो
                तो कार्ड बदलकर दोबारा जाँचें।
              </p>
            </section>
          )}
        </>
      )}
      <p className="text-sm">
        Reviewed <time dateTime={brand.reviewed}>{brand.reviewed}</time> against{' '}
        <Link to="/features">Tap N Bite features</Link> and <Link to="/pricing">monthly and annual pricing</Link>.
      </p>
    </>
  );
}
