import { useNavigate } from 'react-router-dom';
import { Warehouse, ShieldCheck, Boxes, PackageCheck, Tags, Truck, ArrowRight, Check, Cctv, Flame, Forklift } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import SectionHeading from '../components/SectionHeading';
import { SERVICES, SAFETY_BLOCKS } from '../data/siteData';
import usePageMeta from '../hooks/usePageMeta';
import { PAGE_SEO } from '../data/seoData';
import type { LucideIcon } from 'lucide-react';

const ICONS: Record<string, LucideIcon> = {
  warehouse: Warehouse,
  shield: ShieldCheck,
  boxes: Boxes,
  packageCheck: PackageCheck,
  tags: Tags,
  truck: Truck,
  cctv: Cctv,
  flame: Flame,
  forklift: Forklift,
};

export default function ServicesPage() {
  usePageMeta(PAGE_SEO.services);
  const navigate = useNavigate();

  const enquire = (title: string) => {
    navigate('/contact', {
      state: {
        service: title,
        message: `I would like to enquire about ${title}.`,
      },
    });
  };

  return (
    <>
      <PageHeader
        title="Our Services"
        subtitle="From pallet storage to final dispatch, every service is delivered under one accountable roof."
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => {
              const Icon = ICONS[service.icon];
              return (
                <article
                  key={service.id}
                  className="group relative overflow-hidden rounded-xl border border-line bg-white p-6 transition-all hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-softgray transition-colors group-hover:bg-brand">
                    <Icon size={24} className="text-navy transition-colors group-hover:text-white" />
                  </span>
                  <h2 className="mt-4 text-lg font-bold text-navy">{service.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => enquire(service.title)}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-dark transition-colors hover:text-navy"
                  >
                    Enquire
                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-softgray py-16 lg:py-24" aria-label="Safety and infrastructure">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Safety & Infrastructure"
            title="Built to Protect Your Goods"
            description="Every facility follows a strict safety and infrastructure checklist, audited regularly."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {SAFETY_BLOCKS.map((block) => {
              const Icon = ICONS[block.icon];
              return (
                <article
                  key={block.title}
                  className="relative overflow-hidden rounded-xl border border-line bg-white p-7"
                >
                  <span
                    className="pointer-events-none absolute right-0 top-0 h-16 w-16 bg-brand/10 [clip-path:polygon(100%_0,100%_100%,0_0)]"
                    aria-hidden="true"
                  />
                  <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-navy">
                    <Icon size={22} className="text-brand" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-navy">{block.title}</h3>
                  <ul className="mt-4 space-y-2.5">
                    {block.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600">
                        <Check size={16} className="mt-0.5 shrink-0 text-brand-dark" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
