import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Calculator, CheckCircle2, AlertCircle, Loader2, Send } from 'lucide-react';
import { SERVICES, QUICK_QUOTE, CONTACT } from '../data/siteData';
import { submitEnquiryToWeb3Forms, type EnquiryPayload } from '../utils/web3forms';
import EnquiryFallbackActions from './EnquiryFallbackActions';

type SubmitStatus =
  | { state: 'idle' }
  | { state: 'submitting' }
  | { state: 'success'; payload: EnquiryPayload }
  | { state: 'error'; payload: EnquiryPayload; message: string };

interface QuickQuoteFormState {
  service: string;
  city: string;
  duration: string;
  name: string;
  phone: string;
}

const INITIAL_FORM: QuickQuoteFormState = {
  service: '',
  city: QUICK_QUOTE.cities[0],
  duration: QUICK_QUOTE.durations[0],
  name: '',
  phone: '',
};

export default function Hero() {
  const navigate = useNavigate();
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState<SubmitStatus>({ state: 'idle' });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload: EnquiryPayload = {
      source: 'Home Quick Quote',
      service: form.service,
      city: form.city,
      duration: form.duration,
      name: form.name.trim(),
      phone: form.phone.trim(),
    };

    setStatus({ state: 'submitting' });
    const result = await submitEnquiryToWeb3Forms(payload);

    if (result.ok) {
      setStatus({ state: 'success', payload });
    } else {
      setStatus({ state: 'error', payload, message: result.error });
    }
  };

  const resetForm = () => {
    setForm(INITIAL_FORM);
    setStatus({ state: 'idle' });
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

          {status.state === 'success' ? (
            <div className="mt-6 flex flex-col items-center py-4 text-center">
              <CheckCircle2 size={48} className="text-emerald-500" />
              <h3 className="mt-3 text-lg font-extrabold text-navy">
                Quick Quote Sent!
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                Thank you, {status.payload.name.split(' ')[0]}. Your enquiry has been emailed to{' '}
                <span className="font-semibold text-navy">{CONTACT.email}</span>.
              </p>
              <div className="mt-5 w-full">
                <EnquiryFallbackActions payload={status.payload} compact />
              </div>
              <button
                type="button"
                onClick={resetForm}
                className="mt-4 text-xs font-semibold text-slate-500 underline hover:text-navy"
              >
                Send another quick quote
              </button>
            </div>
          ) : status.state === 'error' ? (
            <div className="mt-5 space-y-4">
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-lg border border-amber-200 bg-brand-soft p-3.5 text-left text-xs leading-relaxed text-navy"
              >
                <AlertCircle size={18} className="mt-0.5 shrink-0 text-brand-dark" />
                <div>
                  <p className="font-bold">Send via WhatsApp or Email</p>
                  <p className="mt-0.5 text-slate-700">{status.message}</p>
                </div>
              </div>
              <EnquiryFallbackActions payload={status.payload} compact />
              <button
                type="button"
                onClick={() => setStatus({ state: 'idle' })}
                className="block w-full text-center text-xs font-semibold text-slate-500 underline hover:text-navy"
              >
                Edit details or try again
              </button>
            </div>
          ) : (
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
                    {QUICK_QUOTE.cities.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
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
                    {QUICK_QUOTE.durations.map((d) => (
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
                disabled={status.state === 'submitting'}
                className="flex w-full items-center justify-center gap-2 rounded-md bg-navy px-4 py-3 text-base font-bold text-white transition-colors hover:bg-navy-dark disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status.state === 'submitting' ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Sending Quote...
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Submit Quick Quote
                  </>
                )}
              </button>
              <p className="text-center text-xs text-slate-400">
                Your enquiry is sent directly to our team at {CONTACT.email}.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
