import { Warehouse, MapPin, Calendar } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import SectionHeading from '../components/SectionHeading';
import { WAREHOUSE_LOCATIONS } from '../data/siteData';
import usePageMeta from '../hooks/usePageMeta';
import { PAGE_SEO } from '../data/seoData';

export default function LocationsPage() {
  usePageMeta(PAGE_SEO.locations);

  return (
    <>
      <PageHeader
        title="Our Current Warehouse Locations"
        subtitle="Active warehousing hubs operating across Maharashtra."
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Warehouse Network"
            title="Our Current Warehouse Locations"
            description="Operating warehousing hubs across Shendra MIDC and Bidkin MIDC in Chh. Sambhaji Nagar, Ahilyanagar, and Chakan (Pune) for B2B storage and distribution."
          />

          <div className="mt-12 flex flex-wrap justify-center gap-6">
            {WAREHOUSE_LOCATIONS.map((loc) => (
              <article
                key={loc.id}
                className="relative flex w-full flex-col overflow-hidden rounded-2xl border border-line bg-white p-7 shadow-sm transition-shadow hover:shadow-md sm:w-[calc(50%-0.75rem)] sm:p-8 lg:w-[calc(33.333%-1rem)]"
              >
                <span
                  className="pointer-events-none absolute right-0 top-0 h-20 w-20 bg-brand [clip-path:polygon(100%_0,100%_100%,0_0)]"
                  aria-hidden="true"
                />
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-navy">
                  <Warehouse size={22} className="text-brand" />
                </span>

                <h3 className="mt-4 text-xl font-extrabold text-navy">{loc.name}</h3>

                <div className="mt-5 space-y-3 border-t border-line pt-5 text-sm">
                  <div className="flex items-start gap-2.5 text-slate-600">
                    <MapPin size={16} className="mt-0.5 shrink-0 text-brand" />
                    <span>{loc.midcOrVillage}</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-slate-600">
                    <Calendar size={16} className="mt-0.5 shrink-0 text-brand" />
                    <span>
                      <span className="font-semibold text-navy">Working Days: </span>
                      {loc.workingDays}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
