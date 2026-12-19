import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { ESTIMATOR, QUOTE_CITIES } from '../data/siteData';
import usePageMeta from '../hooks/usePageMeta';
import { PAGE_SEO } from '../data/seoData';

const fmt = (n: number) => n.toLocaleString('en-IN');

export default function EstimatorPage() {
  usePageMeta(PAGE_SEO.estimator);
  const navigate = useNavigate();
  const [city, setCity] = useState<string>(QUOTE_CITIES[0]);
  const [type, setType] = useState<'dry' | 'cold' | 'open'>('dry');
  const [pallets, setPallets] = useState(100);
  const [months, setMonths] = useState(6);

  const recommendedSqft = useMemo(
    () => Math.ceil(pallets * ESTIMATOR.sqftPerPallet),
    [pallets]
  );

  const requestQuote = () => {
    const storageLabel =
      ESTIMATOR.storageTypes.find((t) => t.value === type)?.label ?? type;
    const sizeLabel =
      type === 'open' ? `Floor area: ${fmt(pallets)}` : `Pallets: ${fmt(pallets)}`;
    navigate('/contact', {
      state: {
        city: QUOTE_CITIES.includes(city as (typeof QUOTE_CITIES)[number]) ? city : 'Other',
        message: `Estimator enquiry — City: ${city}, Storage type: ${storageLabel}, ${sizeLabel}, Duration: ${months} month(s), Recommended space: ${fmt(
          recommendedSqft
        )} sq. ft. Please share a detailed quote.`,
      },
    });
  };

  const labelCls = 'mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-500';
  const controlCls =
    'w-full rounded-md border border-line bg-white px-3 py-2.5 text-sm font-semibold text-slate-800 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30';

  return (
    <>
      <PageHeader
        title="Space Estimator"
        subtitle="Adjust the options to get a ballpark estimate of the warehousing space you need."
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="e-city" className={labelCls}>
                    City
                  </label>
                  <select
                    id="e-city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className={controlCls}
                  >
                    {QUOTE_CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="e-type" className={labelCls}>
                    Storage Type
                  </label>
                  <select
                    id="e-type"
                    value={type}
                    onChange={(e) => setType(e.target.value as typeof type)}
                    className={controlCls}
                  >
                    {ESTIMATOR.storageTypes.map((t) => (
                      <option key={t.value} value={t.value}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-6">
                <div className="flex items-baseline justify-between">
                  <label htmlFor="e-pallets" className={labelCls}>
                    {type === 'open' ? 'Floor Area Needed' : 'Pallet Positions'}
                  </label>
                  <span className="text-sm font-extrabold text-brand-dark">
                    {fmt(pallets)}
                  </span>
                </div>
                <input
                  id="e-pallets"
                  type="range"
                  min={10}
                  max={1000}
                  step={10}
                  value={pallets}
                  onChange={(e) => setPallets(Number(e.target.value))}
                  className="w-full accent-brand"
                />
                <div className="mt-1 flex justify-between text-xs text-slate-400">
                  <span>10</span>
                  <span>1,000</span>
                </div>
              </div>

              <div className="mt-4">
                <div className="flex items-baseline justify-between">
                  <label htmlFor="e-months" className={labelCls}>
                    Duration (Months)
                  </label>
                  <span className="text-sm font-extrabold text-brand-dark">{months}</span>
                </div>
                <input
                  id="e-months"
                  type="range"
                  min={1}
                  max={36}
                  value={months}
                  onChange={(e) => setMonths(Number(e.target.value))}
                  className="w-full accent-brand"
                />
                <div className="mt-1 flex justify-between text-xs text-slate-400">
                  <span>1</span>
                  <span>36</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl bg-navy p-6 text-white sm:p-8">
              <div>
                <h2 className="text-lg font-extrabold">Your Estimate</h2>
                <dl className="mt-6">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Recommended Space
                    </dt>
                    <dd className="mt-1 text-3xl font-extrabold text-white">
                      {fmt(recommendedSqft)}{' '}
                      <span className="text-base font-semibold text-slate-300">sq. ft.</span>
                    </dd>
                  </div>
                </dl>
              </div>

              <button
                type="button"
                onClick={requestQuote}
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-md bg-brand px-4 py-3 text-base font-bold text-white transition-colors hover:bg-brand-dark"
              >
                Request Exact Quote
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
