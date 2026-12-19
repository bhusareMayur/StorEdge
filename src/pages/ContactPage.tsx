import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, User, Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { CONTACT, BUSINESS_HOURS, SERVICES } from '../data/siteData';
import usePageMeta from '../hooks/usePageMeta';
import { PAGE_SEO } from '../data/seoData';
import type { ContactPrefill } from '../types';
import { submitEnquiryToWeb3Forms, type EnquiryPayload } from '../utils/web3forms';
import EnquiryFallbackActions from '../components/EnquiryFallbackActions';

interface FormState {
  name: string;
  phone: string;
  email: string;
  service: string;
  city: string;
  message: string;
}

const EMPTY: FormState = {
  name: '',
  phone: '',
  email: '',
  service: '',
  city: '',
  message: '',
};

type SubmitStatus =
  | { state: 'idle' }
  | { state: 'submitting' }
  | { state: 'success'; payload: EnquiryPayload }
  | { state: 'error'; payload: EnquiryPayload; message: string };

function readPrefillState(state: unknown): ContactPrefill | null {
  if (state && typeof state === 'object' && !Array.isArray(state)) {
    return state as ContactPrefill;
  }
  return null;
}

export default function ContactPage() {
  usePageMeta(PAGE_SEO.contact);
  const location = useLocation();
  const prefill = readPrefillState(location.state);

  const [form, setForm] = useState<FormState>(() => ({
    ...EMPTY,
    service: prefill?.service ?? '',
    city: prefill?.city ?? '',
    message: prefill?.message ?? '',
  }));
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<SubmitStatus>({ state: 'idle' });

  const set = (key: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your full name.';
    if (!/^[0-9+ -]{10,15}$/.test(form.phone.trim()))
      next.phone = 'Enter a valid phone number (10-15 digits).';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'Enter a valid email address.';
    if (!form.service) next.service = 'Select a service.';
    if (!form.city.trim()) next.city = 'Enter your city.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const payload: EnquiryPayload = {
      source: 'Contact Quote Form',
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      service: form.service,
      city: form.city.trim(),
      message: form.message.trim(),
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
    setStatus({ state: 'idle' });
    setForm(EMPTY);
  };

  const inputCls = (hasError?: string) =>
    `w-full rounded-md border bg-white px-3.5 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
      hasError
        ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
        : 'border-line focus:border-brand focus:ring-brand/30'
    }`;
  const labelCls = 'mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-500';
  const errCls = 'mt-1 text-xs font-semibold text-red-600';

  return (
    <>
      <PageHeader
        title="Contact & Quote"
        subtitle="Share your requirement — we respond within one business day."
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
            {/* Contact details panel */}
            <aside className="rounded-2xl bg-navy p-7 text-white sm:p-8">
              <h2 className="text-xl font-extrabold">Get in Touch</h2>
              <ul className="mt-6 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <User size={18} className="mt-0.5 shrink-0 text-brand" />
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Contact Person
                    </span>
                    <span className="block font-semibold text-white">{CONTACT.person}</span>
                    <span className="block text-xs text-slate-300">({CONTACT.personRole})</span>
                  </span>
                </li>
                <li>
                  <a href={CONTACT.phoneLink} className="flex items-start gap-3 transition-colors hover:text-brand">
                    <Phone size={18} className="mt-0.5 shrink-0 text-brand" />
                    <span>
                      <span className="block text-xs font-semibold uppercase tracking-wide text-slate-400">Phone</span>
                      {CONTACT.phoneDisplay}
                    </span>
                  </a>
                </li>
                <li>
                  <a href={`mailto:${CONTACT.email}`} className="flex items-start gap-3 break-all transition-colors hover:text-brand">
                    <Mail size={18} className="mt-0.5 shrink-0 text-brand" />
                    <span>
                      <span className="block text-xs font-semibold uppercase tracking-wide text-slate-400">Email</span>
                      {CONTACT.email}
                    </span>
                  </a>
                </li>
                {CONTACT.locations.map((loc) => (
                  <li key={loc.id} className="flex items-start gap-3">
                    <MapPin size={18} className="mt-0.5 shrink-0 text-brand" />
                    <span>
                      <span className="block text-xs font-semibold uppercase tracking-wide text-slate-400">{loc.name}</span>
                      {loc.address}
                    </span>
                  </li>
                ))}
                <li className="flex items-start gap-3">
                  <Clock size={18} className="mt-0.5 shrink-0 text-brand" />
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wide text-slate-400">Business Hours</span>
                    {BUSINESS_HOURS.map((h) => (
                      <span key={h.day} className="block">
                        {h.day}: {h.hours}
                      </span>
                    ))}
                  </span>
                </li>
              </ul>
            </aside>

            {/* Form panel */}
            <div className="rounded-2xl border border-line bg-white p-7 shadow-sm sm:p-8">
              {status.state === 'success' ? (
                <div className="flex h-full flex-col items-center justify-center py-6 text-center">
                  <CheckCircle2 size={56} className="text-emerald-500" />
                  <h2 className="mt-4 text-2xl font-extrabold text-navy">
                    Thank you, {status.payload.name.split(' ')[0]}!
                  </h2>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-600">
                    Your enquiry has been sent directly to{' '}
                    <span className="font-semibold text-navy">{CONTACT.email}</span>. We will
                    respond within one business day.
                  </p>
                  <div className="mt-6 w-full max-w-sm">
                    <EnquiryFallbackActions payload={status.payload} />
                  </div>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-4 text-sm font-semibold text-slate-500 underline hover:text-navy"
                  >
                    Submit another enquiry
                  </button>
                </div>
              ) : status.state === 'error' ? (
                <div className="flex h-full flex-col items-center justify-center py-6 text-center">
                  <AlertCircle size={56} className="text-brand-dark" />
                  <h2 className="mt-4 text-2xl font-extrabold text-navy">
                    Send via WhatsApp or Email
                  </h2>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                    {status.message}
                  </p>
                  <div className="mt-6 w-full max-w-sm">
                    <EnquiryFallbackActions payload={status.payload} />
                  </div>
                  <button
                    type="button"
                    onClick={() => setStatus({ state: 'idle' })}
                    className="mt-4 text-sm font-semibold text-slate-500 underline hover:text-navy"
                  >
                    Edit details or try again
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-name" className={labelCls}>Full Name *</label>
                      <input
                        id="c-name"
                        type="text"
                        placeholder="Your name"
                        value={form.name}
                        onChange={(e) => set('name', e.target.value)}
                        aria-invalid={!!errors.name}
                        className={inputCls(errors.name)}
                      />
                      {errors.name && <p className={errCls}>{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="c-phone" className={labelCls}>Phone *</label>
                      <input
                        id="c-phone"
                        type="tel"
                        placeholder="10-digit mobile"
                        value={form.phone}
                        onChange={(e) => set('phone', e.target.value)}
                        aria-invalid={!!errors.phone}
                        className={inputCls(errors.phone)}
                      />
                      {errors.phone && <p className={errCls}>{errors.phone}</p>}
                    </div>
                    <div>
                      <label htmlFor="c-email" className={labelCls}>Email *</label>
                      <input
                        id="c-email"
                        type="email"
                        placeholder="you@company.com"
                        value={form.email}
                        onChange={(e) => set('email', e.target.value)}
                        aria-invalid={!!errors.email}
                        className={inputCls(errors.email)}
                      />
                      {errors.email && <p className={errCls}>{errors.email}</p>}
                    </div>
                    <div>
                      <label htmlFor="c-service" className={labelCls}>Service *</label>
                      <select
                        id="c-service"
                        value={form.service}
                        onChange={(e) => set('service', e.target.value)}
                        aria-invalid={!!errors.service}
                        className={inputCls(errors.service)}
                      >
                        <option value="" disabled>Select a service</option>
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.title}>{s.title}</option>
                        ))}
                      </select>
                      {errors.service && <p className={errCls}>{errors.service}</p>}
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="c-city" className={labelCls}>City *</label>
                      <input
                        id="c-city"
                        type="text"
                        placeholder="Your city"
                        value={form.city}
                        onChange={(e) => set('city', e.target.value)}
                        aria-invalid={!!errors.city}
                        className={inputCls(errors.city)}
                      />
                      {errors.city && <p className={errCls}>{errors.city}</p>}
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="c-message" className={labelCls}>Message</label>
                      <textarea
                        id="c-message"
                        rows={4}
                        placeholder="Product type, volume, duration, special requirements..."
                        value={form.message}
                        onChange={(e) => set('message', e.target.value)}
                        className={inputCls()}
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={status.state === 'submitting'}
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-md bg-brand px-4 py-3.5 text-base font-bold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {status.state === 'submitting' ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        Sending Enquiry...
                      </>
                    ) : (
                      <>
                        <Send size={18} />
                        Submit Enquiry
                      </>
                    )}
                  </button>
                  <p className="mt-3 text-center text-xs text-slate-400">
                    Your enquiry is emailed directly to {CONTACT.email}, with WhatsApp &amp; email fallback.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
