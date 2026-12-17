import { useNavigate } from 'react-router-dom';
import { Blocks, Settings, Building2, Check } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import HowItWorks from '../components/HowItWorks';
import { STORAGE_MODELS } from '../data/siteData';
import usePageTitle from '../hooks/usePageTitle';

const ICONS: Record<string, typeof Blocks> = {
  blocks: Blocks,
  settings: Settings,
  building: Building2,
};

const COMPARISON: { feature: string; values: [string, string, string] }[] = [
  { feature: 'Best for', values: ['Seasonal / growing volumes', 'End-to-end outsourced ops', 'Long-term dedicated ops'] },
  { feature: 'Billing basis', values: ['Per pallet / sq. ft.', 'Per pallet + service charges', 'Fixed monthly + manpower'] },
  { feature: 'Minimum commitment', values: ['1 month', '3–6 months', '12+ months'] },
  { feature: 'WMS dashboard access', values: ['Included', 'Included', 'Included'] },
  { feature: 'Pick / pack / kitting', values: ['On request', 'Included', 'Under your SOPs'] },
  { feature: 'Dedicated operations manager', values: ['Shared', 'Dedicated', 'Dedicated team'] },
  { feature: 'Custom racking & layout', values: ['—', 'Partial', 'Fully custom'] },
];

export default function ModelsPage() {
  usePageTitle('Storage Models');
  const navigate = useNavigate();

  const requestQuote = (name: string) => {
    navigate('/contact', {
      state: {
        service: name,
        message: `I would like a custom quote for the ${name} model.`,
      },
    });
  };

  return (
    <>
      <PageHeader
        title="Storage Models"
        subtitle="Choose the model that fits your business. Every engagement is quoted individually — request a custom quote for exact pricing."
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-3">
            {STORAGE_MODELS.map((model) => {
              const Icon = ICONS[model.icon];
              return (
                <article
                  key={model.name}
                  className={`relative flex flex-col rounded-2xl border p-8 transition-all hover:-translate-y-1 hover:shadow-xl ${
                    model.highlighted
                      ? 'border-2 border-brand bg-navy text-white shadow-lg'
                      : 'border-line bg-white'
                  }`}
                >
                  {model.highlighted && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-brand px-4 py-1 text-xs font-bold uppercase tracking-wider text-white">
                      Most Popular
                    </span>
                  )}
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-lg ${
                      model.highlighted ? 'bg-brand/20' : 'bg-softgray'
                    }`}
                  >
                    <Icon size={24} className="text-brand" />
                  </span>
                  <h2
                    className={`mt-4 text-xl font-extrabold ${
                      model.highlighted ? 'text-white' : 'text-navy'
                    }`}
                  >
                    {model.name}
                  </h2>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      model.highlighted ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {model.description}
                  </p>
                  <p
                    className={`mt-5 text-2xl font-extrabold ${
                      model.highlighted ? 'text-brand' : 'text-navy'
                    }`}
                  >
                    Custom Quote
                  </p>
                  <ul
                    className={`mt-4 flex-1 space-y-2.5 border-t pt-5 text-sm ${
                      model.highlighted ? 'border-white/10' : 'border-line'
                    }`}
                  >
                    {model.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Check size={17} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
                        <span className={model.highlighted ? 'text-slate-200' : 'text-slate-600'}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => requestQuote(model.name)}
                    className={`mt-6 block rounded-md px-4 py-3 text-center text-sm font-bold transition-colors ${
                      model.highlighted
                        ? 'bg-brand text-white hover:bg-brand-dark'
                        : 'border-2 border-navy text-navy hover:bg-navy hover:text-white'
                    }`}
                  >
                    Request Custom Quote
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Comparison matrix */}
      <section className="bg-softgray py-16 lg:py-24" aria-label="Model comparison">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-extrabold text-navy sm:text-3xl">
            Compare Models Side by Side
          </h2>
          <div className="mt-10 overflow-x-auto rounded-2xl border border-line bg-white shadow-sm">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead>
                <tr className="border-b border-line bg-navy text-white">
                  <th className="px-5 py-4 font-bold">Feature</th>
                  {STORAGE_MODELS.map((m) => (
                    <th key={m.name} className="px-5 py-4 font-bold">
                      {m.name}
                      {m.highlighted && (
                        <span className="ml-2 rounded-full bg-brand px-2 py-0.5 text-[10px] font-bold uppercase">
                          Popular
                        </span>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {COMPARISON.map((row) => (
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
