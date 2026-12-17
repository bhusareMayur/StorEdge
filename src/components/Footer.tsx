import { Link } from 'react-router-dom';
import { Phone, MessageCircle, ArrowUp, Mail, MapPin } from 'lucide-react';
import Logo from './Logo';
import { CONTACT, NAV_LINKS, SERVICES } from '../data/siteData';

export default function Footer() {
  return (
    <>
      <footer className="relative overflow-hidden bg-navy-dark text-slate-300">
        <div
          className="pointer-events-none absolute -right-8 top-0 h-44 w-44 bg-brand [clip-path:polygon(100%_0,100%_100%,0_0)] opacity-90"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_1fr]">
            <div>
              <div className="w-fit rounded-lg bg-white/95 p-2.5">
                <Logo />
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed">
                {CONTACT.tagline}. B2B warehousing, secure storage, inventory management and
                logistics support across Maharashtra.
              </p>
            </div>

            <nav aria-label="Footer">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">Quick Links</h3>
              <ul className="mt-4 space-y-2 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="transition-colors hover:text-brand">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">Contact</h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <a href={CONTACT.phoneLink} className="flex items-center gap-2.5 transition-colors hover:text-brand">
                    <Phone size={16} className="shrink-0 text-brand" />
                    {CONTACT.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-2.5 break-all transition-colors hover:text-brand">
                    <Mail size={16} className="shrink-0 text-brand" />
                    {CONTACT.email}
                  </a>
                </li>
                {CONTACT.locations.map((loc) => (
                  <li key={loc.id} className="flex items-start gap-2.5">
                    <MapPin size={16} className="mt-0.5 shrink-0 text-brand" />
                    <span>{loc.address}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs sm:flex-row">
            <p>© 2026 {CONTACT.company}. All rights reserved.</p>
            <p className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-slate-400">
              {SERVICES.slice(0, 3).map((s) => (
                <span key={s.id}>{s.title}</span>
              ))}
            </p>
          </div>
        </div>
      </footer>

      {/* Floating buttons */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
        <a
          href={CONTACT.phoneLink}
          aria-label={`Call ${CONTACT.phoneDisplay}`}
          className="flex items-center justify-center rounded-full bg-navy p-3.5 text-white shadow-lg transition-transform hover:scale-110"
        >
          <Phone size={22} />
        </a>
        <a
          href={`${CONTACT.whatsapp}?text=${encodeURIComponent(
            'Hello StorEdge Solutions, I would like to enquire about your warehousing services.'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="flex items-center justify-center rounded-full bg-emerald-600 p-3.5 text-white shadow-lg transition-transform hover:scale-110"
        >
          <MessageCircle size={22} />
        </a>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="hidden items-center justify-center rounded-full border border-line bg-white p-3.5 text-navy shadow-lg transition-transform hover:scale-110 sm:flex"
        >
          <ArrowUp size={20} />
        </button>
      </div>
    </>
  );
}
