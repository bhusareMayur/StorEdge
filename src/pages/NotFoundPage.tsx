import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import Logo from '../components/Logo';
import usePageMeta from '../hooks/usePageMeta';
import { PAGE_SEO } from '../data/seoData';

export default function NotFoundPage() {
  usePageMeta(PAGE_SEO.notFound);

  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-navy-dark px-4 py-24">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            'linear-gradient(120deg, #041E42 0%, #062C5E 55%, #0A3D7E 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="ribbon-accent pointer-events-none absolute right-0 top-0 h-28 w-28 bg-brand/90"
        aria-hidden="true"
      />
      <div className="relative text-center">
        <div className="mx-auto w-fit rounded-2xl bg-white p-5">
          <Logo />
        </div>
        <p className="mt-8 text-7xl font-extrabold text-brand sm:text-8xl">404</p>
        <h1 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
          This Page Has Moved Out of the Warehouse
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-300">
          The page you are looking for does not exist or has been moved. Let's get you back
          to familiar ground.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-brand px-6 py-3 text-base font-bold text-white transition-colors hover:bg-brand-dark"
          >
            <Home size={18} />
            Back to Home
          </Link>
          <button
            type="button"
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 rounded-md border-2 border-white/30 px-6 py-3 text-base font-bold text-white transition-colors hover:border-brand hover:text-brand"
          >
            <ArrowLeft size={18} />
            Go Back
          </button>
        </div>
      </div>
    </section>
  );
}
