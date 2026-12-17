import { useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, CheckCircle2 } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { CONTACT, BUSINESS_HOURS, SERVICES } from '../data/siteData';
import usePageTitle from '../hooks/usePageTitle';
import type { ContactPrefill } from '../types';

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

function readPrefillState(state: unknown): ContactPrefill | null {
  if (state && typeof state === 'object' && !Array.isArray(state)) {
    return state as ContactPrefill;
  }
  return null;
}

export default function ContactPage() {
  usePageTitle('Contact & Get a Quote');
  const location = useLocation();
  const prefill = readPrefillState(location.state);

  const [form, setForm] = useState<FormState>(() => ({
    ...EMPTY,
    service: prefill?.service ?? '',
    city: prefill?.city ?? '',
    message: prefill?.message ?? '',
  }));
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState<FormState | null>(null);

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

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) setSubmitted(form);
  };

  const encodedText = useMemo(() => {
    if (!submitted) return '';
    const lines = [
      `New warehousing enquiry — ${CONTACT.company}`,
      `Name: ${submitted.name}`,
      `Phone: ${submitted.phone}`,
      `Email: ${submitted.email}`,
      `Service: ${submitted.service}`,
      `City: ${submitted.city}`,
      `Message: ${submitted.message || '-'}`,
    ];
    return encodeURIComponent(lines.join('\n'));
  }, [submitted]);

  const whatsappUrl = `https://wa.me/918600395937?text=${encodedText}`;
  const mailtoUrl = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
    `Warehousing Enquiry — ${submitted?.name || ''}`
  )}&body=${encodedText}`;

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
              <p className="mt-1 text-sm text-slate-300">
                Contact person: <strong className="text-white">{CONTACT.person}</strong>
              </p>
              <ul className="mt-6 space-y-4 text-sm">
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
              {submitted ? (
                <div className="flex h-full flex-col items-center justify-center py-6 text-center">
                  <CheckCircle2 size={56} className="text-emerald-500" />
                  <h2 className="mt-4 text-2xl font-extrabold text-navy">
                    Thank you, {submitted.name.split(' ')[0]}!
                  </h2>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-600">
                    Your enquiry is ready. Send it to us in one click via WhatsApp or email —
                    we will respond within one business day.
                  </p>
                  <div className="mt-6 flex w-full max-w-sm flex-col gap-3 sm:flex-row">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-1 items-center justify-center gap-2 rounded-md bg-emerald-600 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-emerald-700"
                    >
                      <MessageCircle size={18} />
                      Send via WhatsApp
                    </a>
                    <a
                      href={mailtoUrl}
                      className="flex flex-1 items-center justify-center gap-2 rounded-md bg-navy px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-navy-dark"
                    >
                      <Send size={18} />
                      Send via Email
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(null);
                      setForm(EMPTY);
                    }}
                    className="mt-4 text-sm font-semibold text-slate-500 underline hover:text-navy"
                  >
                    Submit another enquiry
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
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-md bg-brand px-4 py-3.5 text-base font-bold text-white transition-colors hover:bg-brand-dark"
                  >
                    <Send size={18} />
                    Submit Enquiry
                  </button>
                  <p className="mt-3 text-center text-xs text-slate-400">
                    After submitting, you can send the enquiry via WhatsApp or email in one click.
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
