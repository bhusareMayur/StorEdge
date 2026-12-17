import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Info, ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { ESTIMATOR } from '../data/siteData';
import usePageTitle from '../hooks/usePageTitle';

const fmt = (n: number) => n.toLocaleString('en-IN');

export default function EstimatorPage() {
  usePageTitle('Space & Cost Estimator');
  const navigate = useNavigate();
  const [city, setCity] = useState(ESTIMATOR.cities[0]);
  const [type, setType] = useState<'dry' | 'cold' | 'open'>('dry');
  const [pallets, setPallets] = useState(100);
  const [months, setMonths] = useState(6);

  const result = useMemo(() => {
    const sqft = Math.ceil(pallets * ESTIMATOR.sqftPerPallet);
    const rate = ESTIMATOR.rates[type];
    return {
      sqft,
      min: sqft * rate.min,
      max: sqft * rate.max,
    };
  }, [pallets, type]);

  const requestQuote = () => {
    navigate('/contact', {
      state: {
        city: ESTIMATOR.cities.includes(city as never) ? city : 'Other',
        message: `Estimator enquiry — City: ${city}, Storage type: ${
          ESTIMATOR.storageTypes.find((t) => t.value === type)?.label
        }, Volume: ${pallets} pallets (~${fmt(result.sqft)} sq. ft.), Duration: ${months} month(s). Please share a detailed quote.`,
      },
    });
  };

  const labelCls = 'mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-500';
  const controlCls =
    'w-full rounded-md border border-line bg-white px-3 py-2.5 text-sm font-semibold text-slate-800 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30';

  return (
    <>
      <PageHeader
        title="Space & Cost Estimator"
        subtitle="Adjust the options to get a ballpark of the space you need and an indicative monthly spend."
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
                    {ESTIMATOR.cities.map((c) => (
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

              <button
                type="button"
                onClick={requestQuote}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-md bg-brand px-4 py-3 text-base font-bold text-white transition-colors hover:bg-brand-dark"
              >
                Request Exact Quote
                <ArrowRight size={18} />
              </button>
            </div>

            <div className="flex flex-col rounded-2xl bg-navy p-6 text-white sm:p-8">
              <h2 className="text-lg font-extrabold">Your Estimate</h2>
              <dl className="mt-6 space-y-5">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Recommended Space
                  </dt>
                  <dd className="mt-1 text-3xl font-extrabold text-white">
                    {fmt(result.sqft)}{' '}
                    <span className="text-base font-semibold text-slate-300">sq. ft.</span>
                  </dd>
                </div>
                <div className="border-t border-white/10 pt-5">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Indicative Monthly Cost
                  </dt>
                  <dd className="mt-1 text-3xl font-extrabold text-brand">
                    ₹{fmt(result.min)} – ₹{fmt(result.max)}
                  </dd>
                </div>
              </dl>
              <div className="mt-auto flex gap-2.5 rounded-lg bg-white/5 p-4 pt-4 text-xs leading-relaxed text-slate-300">
                <Info size={16} className="mt-0.5 shrink-0 text-brand" />
                <p>
                  This is a <strong className="text-white">sample estimate only</strong>, based
                  on dummy rates. Actual pricing depends on site, volume, handling and services —
                  request a custom quote for exact figures.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
