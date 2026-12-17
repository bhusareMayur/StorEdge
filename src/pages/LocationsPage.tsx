import { MapPin, Phone, Mail, ExternalLink } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { CONTACT, BUSINESS_HOURS } from '../data/siteData';
import usePageTitle from '../hooks/usePageTitle';

export default function LocationsPage() {
  usePageTitle('Our Locations');

  return (
    <>
      <PageHeader
        title="Our Locations"
        subtitle="Two facilities across Maharashtra. Visit us, call us or open the site directly in Google Maps."
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            {CONTACT.locations.map((loc) => (
              <article
                key={loc.id}
                className="relative flex flex-col overflow-hidden rounded-2xl border border-line bg-white p-7 shadow-sm transition-shadow hover:shadow-md sm:p-8"
              >
                <span
                  className="pointer-events-none absolute right-0 top-0 h-20 w-20 bg-brand [clip-path:polygon(100%_0,100%_100%,0_0)]"
                  aria-hidden="true"
                />
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-navy">
                  <MapPin size={22} className="text-brand" />
                </span>
                <h2 className="mt-4 text-xl font-extrabold text-navy">{loc.name}</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{loc.address}</p>

                <div className="mt-5 space-y-2.5 border-t border-line pt-5 text-sm">
                  <a
                    href={CONTACT.phoneLink}
                    className="flex items-center gap-2.5 font-semibold text-navy transition-colors hover:text-brand-dark"
                  >
                    <Phone size={16} className="shrink-0 text-brand" />
                    {CONTACT.phoneDisplay}
                  </a>
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="flex items-center gap-2.5 break-all font-semibold text-navy transition-colors hover:text-brand-dark"
                  >
                    <Mail size={16} className="shrink-0 text-brand" />
                    {CONTACT.email}
                  </a>
                </div>

                <div className="mt-6 space-y-1.5 border-t border-line pt-5">
                  {BUSINESS_HOURS.map((h) => (
                    <p key={h.day} className="flex justify-between text-xs text-slate-500">
                      <span className="font-semibold">{h.day}</span>
                      <span>{h.hours}</span>
                    </p>
                  ))}
                </div>

                <a
                  href={loc.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-md border-2 border-navy px-4 py-2.5 text-sm font-bold text-navy transition-colors hover:bg-navy hover:text-white"
                >
                  Open in Google Maps
                  <ExternalLink size={16} />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
