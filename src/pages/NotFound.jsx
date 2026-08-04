import { Link } from 'react-router-dom';
import Seo from '../components/Seo.jsx';
import { ArrowRight } from '../components/icons.jsx';

export default function NotFound() {
  return (
    <main id="main" className="relative isolate flex min-h-[60vh] items-center justify-center px-4 py-24">
      <Seo title="Page not found | Tap N Bite" description="The page you were looking for does not exist." />
      <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-brand-300/20 blur-3xl animate-blob" />
      <div className="relative text-center">
        <p className="font-display text-6xl font-extrabold text-gradient">404</p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">This page doesn't exist.</h1>
        <p className="mx-auto mt-3 max-w-md text-slate-600">
          The link may be out of date. Head back home, or take the product tour instead.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="btn-sheen group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-ember-500 px-6 py-3 text-sm font-semibold text-white shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow-lg"
          >
            Back to Home
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <Link
            to="/features"
            className="inline-flex items-center rounded-full border-2 border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-400 hover:text-brand-600"
          >
            Explore Features
          </Link>
        </div>
      </div>
    </main>
  );
}
