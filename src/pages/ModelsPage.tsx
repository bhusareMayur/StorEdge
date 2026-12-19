import { useNavigate } from 'react-router-dom';
import {
  Pill,
  Thermometer,
  Snowflake,
  Warehouse,
  FlaskConical,
  Container,
  Check,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import HowItWorks from '../components/HowItWorks';
import { STORAGE_MODELS, MODEL_COMPARISON, type StorageModel } from '../data/siteData';
import usePageMeta from '../hooks/usePageMeta';
import { PAGE_SEO } from '../data/seoData';

const ICONS: Record<StorageModel['icon'], LucideIcon> = {
  pill: Pill,
  thermometer: Thermometer,
  snowflake: Snowflake,
  warehouse: Warehouse,
  flask: FlaskConical,
  container: Container,
};

export default function ModelsPage() {
  usePageMeta(PAGE_SEO.models);
  const navigate = useNavigate();

  const requestQuote = (name: string) => {
    navigate('/contact', {
      state: {
        service: name,
        message: `I would like to enquire about ${name}.`,
      },
    });
  };

  return (
    <>
      <PageHeader
        title="Storage Models"
        subtitle="Choose the warehouse category that fits your product, compliance and handling requirements — request a custom quote for tailored pricing."
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {STORAGE_MODELS.map((model) => {
              const Icon = ICONS[model.icon];
              return (
                <article
                  key={model.id}
                  className="group relative flex flex-col rounded-2xl border border-line bg-white p-7 transition-all hover:-translate-y-1 hover:border-brand/40 hover:shadow-xl"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-softgray transition-colors group-hover:bg-brand">
                    <Icon size={24} className="text-brand transition-colors group-hover:text-white" />
                  </span>
                  <h2 className="mt-4 text-xl font-extrabold text-navy">{model.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {model.description}
                  </p>
                  <ul className="mt-5 flex-1 space-y-2.5 border-t border-line pt-5 text-sm">
                    {model.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2.5">
                        <Check size={17} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
                        <span className="text-slate-600">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => requestQuote(model.name)}
                    className="mt-6 flex items-center justify-center gap-2 rounded-md border-2 border-navy px-4 py-3 text-center text-sm font-bold text-navy transition-colors hover:bg-navy hover:text-white"
                  >
                    Get Quote / Enquire
                    <ArrowRight size={16} />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Comparison matrix */}
      <section className="bg-softgray py-16 lg:py-24" aria-label="Warehouse category comparison">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-extrabold text-navy sm:text-3xl">
            Compare Warehouse Categories
          </h2>
          <div className="mt-10 overflow-x-auto rounded-2xl border border-line bg-white shadow-sm">
            <table className="w-full min-w-[920px] text-left text-sm">
              <thead>
                <tr className="border-b border-line bg-navy text-white">
                  <th className="px-5 py-4 font-bold">Criteria</th>
                  {STORAGE_MODELS.map((m) => (
                    <th key={m.id} className="px-5 py-4 font-bold">
                      {m.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {MODEL_COMPARISON.map((row) => (
                  <tr key={row.feature} className="transition-colors hover:bg-softgray">
                    <td className="px-5 py-3.5 font-bold text-navy">{row.feature}</td>
                    {row.values.map((value, i) => (
                      <td key={i} className="px-5 py-3.5 text-slate-600">
                        {value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <HowItWorks />
    </>
  );
}
