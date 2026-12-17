import { Link } from 'react-router-dom';
import { ArrowRight, Warehouse, Boxes, Calculator, MapPin, CircleHelp, MonitorSmartphone } from 'lucide-react';
import Hero from '../components/Hero';
import { Pillars, ImpactStats } from '../components/Pillars';
import SectionHeading from '../components/SectionHeading';
import { INDUSTRIES, TESTIMONIALS } from '../data/siteData';
import usePageTitle from '../hooks/usePageTitle';

const PREVIEW_CARDS = [
  {
    to: '/services',
    icon: Warehouse,
    title: 'Our Services',
    description:
      'B2B warehousing, secure storage, inventory management, pick/pack, kitting and distribution.',
  },
  {
    to: '/models',
    icon: Boxes,
    title: 'Storage Models',
    description:
      'Shared storage, managed fulfillment or a dedicated warehouse — compare all three tiers.',
  },
  {
    to: '/estimator',
    icon: Calculator,
    title: 'Space Estimator',
    description:
      'Get an indicative space and cost range for your requirement in under a minute.',
  },
  {
    to: '/technology',
    icon: MonitorSmartphone,
    title: 'WMS Technology',
    description:
      'Live inventory, inbound/outbound tracking and alerts through our client dashboard.',
  },
  {
    to: '/locations',
    icon: MapPin,
    title: 'Our Locations',
    description:
      'Two facilities in Maharashtra — Ahilyanagar and Wagholi (Pune), managed in-house.',
  },
  {
    to: '/faq',
    icon: CircleHelp,
    title: 'FAQs',
    description:
      'Answers on pricing, safety, FIFO handling, contracts and minimum commitments.',
  },
];

export default function HomePage() {
  usePageTitle('Warehousing & Logistics in Maharashtra');

  return (
    <>
      <Hero />
      <Pillars />
      <ImpactStats />

      {/* Preview cards */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Explore StorEdge"
            title="Everything Your Supply Chain Needs"
            description="Dive deeper into each part of our operation."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PREVIEW_CARDS.map((card) => (
              <Link
                key={card.to}
                to={card.to}
                className="group rounded-xl border border-line bg-white p-6 transition-all hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-softgray transition-colors group-hover:bg-brand">
                  <card.icon size={24} className="text-navy transition-colors group-hover:text-white" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-navy">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {card.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-dark transition-colors group-hover:text-navy">
                  View details
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <IndustriesSection />
      <TestimonialsSection />
    </>
  );
}

function IndustriesSection() {
  return (
    <section className="bg-softgray py-16" aria-label="Industries we serve">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Industries We Serve" title="Trusted Across Sectors" />
        <div className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-3">
          {INDUSTRIES.map((industry) => (
            <span
              key={industry}
              className="rounded-full border border-line bg-white px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-brand hover:bg-brand-soft"
            >
              {industry}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="bg-white py-16 lg:py-24" aria-label="Testimonials">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="What Clients Say"
          description="Sample quotes shown for demonstration — replaced with real client feedback soon."
        />
        <div className="mx-auto mt-12 grid max-w-6xl gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <figure
              key={i}
              className="flex flex-col rounded-xl border border-line bg-softgray p-7"
            >
              <blockquote className="flex-1 text-sm leading-relaxed text-slate-600">
                “{t.text}”
              </blockquote>
              <figcaption className="mt-5 border-t border-line pt-4">
                <p className="text-sm font-bold text-navy">{t.name}</p>
                <p className="text-xs text-slate-500">{t.company}</p>
              </figcaption>
              <span className="mt-3 inline-block w-fit rounded-full bg-brand-soft px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand-dark">
                Placeholder testimonial
              </span>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
