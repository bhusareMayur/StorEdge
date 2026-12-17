import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Calculator } from 'lucide-react';
import { SERVICES, ESTIMATOR } from '../data/siteData';

export default function Hero() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    service: '',
    city: ESTIMATOR.cities[0],
    duration: '1-3 months',
    name: '',
    phone: '',
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/contact', {
      state: {
        service: form.service,
        city: form.city,
        message: `Quick enquiry from home page — Service: ${form.service || 'Not selected'}, Location: ${form.city}, Duration: ${form.duration}, Name: ${form.name}, Phone: ${form.phone}`,
      },
    });
  };

  const inputCls =
    'w-full rounded-md border border-line bg-white px-3 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30';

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
        className="ribbon-accent pointer-events-none absolute right-0 top-0 h-40 w-40 bg-brand/90 sm:h-56 sm:w-56"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-32 w-32 bg-brand/20 [clip-path:polygon(100%_0,100%_100%,0_100%)] sm:h-48 sm:w-48"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-16 pt-28 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-14 lg:px-8 lg:pb-24 lg:pt-36">
        <div className="animate-fade-up">
          <span className="inline-block rounded-full border border-brand/40 bg-brand/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-brand">
            Warehousing &amp; Logistics — Maharashtra, India
          </span>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.15] text-white sm:text-5xl lg:text-[3.4rem]">
            Smart Storage.
            <br />
            Secure Warehousing.
            <br />
            <span className="text-brand">Reliable Dispatch.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Your Trusted Partner for Smart &amp; Secure Warehousing
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-brand px-6 py-3.5 text-base font-bold text-white transition-colors hover:bg-brand-dark"
            >
              Request a Quote
              <ArrowRight size={18} />
            </button>
            <button
              type="button"
              onClick={() => navigate('/estimator')}
              className="inline-flex items-center justify-center gap-2 rounded-md border-2 border-white/30 px-6 py-3.5 text-base font-bold text-white transition-colors hover:border-brand hover:text-brand"
            >
              <Calculator size={18} />
              Estimate Space
            </button>
          </div>
        </div>

        {/* Quick quote box */}
        <div className="animate-fade-up rounded-xl bg-white p-6 shadow-2xl shadow-navy-dark/40 sm:p-8">
          <h2 className="text-xl font-extrabold text-navy">Get a Quick Quote</h2>
          <p className="mt-1 text-sm text-slate-500">
            Tell us what you need — we respond within one business day.
          </p>
          <form onSubmit={submit} className="mt-5 space-y-3.5">
            <div>
              <label htmlFor="q-service" className="mb-1 block text-xs font-bold uppercase tracking-wide text-slate-500">
                Service Needed
              </label>
              <select
                id="q-service"
                required
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
                className={inputCls}
              >
                <option value="" disabled>
                  Select a service
                </option>
                {SERVICES.map((s) => (
                  <option key={s.id} value={s.title}>
                    {s.title}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid gap-3.5 sm:grid-cols-2">
              <div>
                <label htmlFor="q-city" className="mb-1 block text-xs font-bold uppercase tracking-wide text-slate-500">
                  City
                </label>
                <select
                  id="q-city"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className={inputCls}
                >
                  {ESTIMATOR.cities.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="q-duration" className="mb-1 block text-xs font-bold uppercase tracking-wide text-slate-500">
                  Duration
                </label>
                <select
                  id="q-duration"
                  value={form.duration}
                  onChange={(e) => setForm({ ...form, duration: e.target.value })}
                  className={inputCls}
                >
                  {['1-3 months', '3-6 months', '6-12 months', '12+ months'].map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="grid gap-3.5 sm:grid-cols-2">
              <div>
                <label htmlFor="q-name" className="mb-1 block text-xs font-bold uppercase tracking-wide text-slate-500">
                  Your Name
                </label>
                <input
                  id="q-name"
                  type="text"
                  required
                  placeholder="Full name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="q-phone" className="mb-1 block text-xs font-bold uppercase tracking-wide text-slate-500">
                  Phone
                </label>
                <input
                  id="q-phone"
                  type="tel"
                  required
                  pattern="[0-9+ -]{10,15}"
                  placeholder="10-digit mobile"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className={inputCls}
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full rounded-md bg-navy px-4 py-3 text-base font-bold text-white transition-colors hover:bg-navy-dark"
            >
              Continue to Full Enquiry
            </button>
            <p className="text-center text-xs text-slate-400">
              Your details are carried over to the contact page — nothing is sent yet.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
