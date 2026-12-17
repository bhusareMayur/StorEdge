import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface Props {
  title: string;
  subtitle?: string;
}

export default function PageHeader({ title, subtitle }: Props) {
  return (
    <section className="relative overflow-hidden bg-navy-dark">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            'linear-gradient(120deg, #041E42 0%, #062C5E 55%, #0A3D7E 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="ribbon-accent pointer-events-none absolute right-0 top-0 h-28 w-28 bg-brand/90 sm:h-40 sm:w-40"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-28 sm:px-6 lg:px-8 lg:pb-16 lg:pt-32">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 sm:text-sm">
            <li>
              <Link to="/" className="transition-colors hover:text-brand">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight size={14} className="text-brand" />
            </li>
            <li aria-current="page" className="text-white">
              {title}
            </li>
          </ol>
        </nav>
        <h1 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-3 max-w-2xl leading-relaxed text-slate-300">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
