import { Warehouse, ShieldCheck, Boxes, Truck } from 'lucide-react';
import { PILLARS, HERO_STATS } from '../data/siteData';

const ICONS: Record<string, typeof Warehouse> = {
  warehouse: Warehouse,
  shield: ShieldCheck,
  boxes: Boxes,
  truck: Truck,
};

export function Pillars() {
  return (
    <section aria-label="Our core pillars" className="bg-navy-dark">
      <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
        {PILLARS.map((p) => {
          const Icon = ICONS[p.icon];
          return (
            <div
              key={p.title}
              className="flex items-center gap-4 px-6 py-6 sm:justify-center"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand/15">
                <Icon size={22} className="text-brand" />
              </span>
              <h2 className="text-sm font-bold leading-snug text-white sm:max-w-[10rem] lg:max-w-none">
                {p.title}
              </h2>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function ImpactStats() {
  return (
    <section className="bg-softgray py-16" aria-label="Company impact">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {HERO_STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-line bg-white p-6 text-center shadow-sm transition-shadow hover:shadow-md"
            >
              <p className="text-3xl font-extrabold text-navy sm:text-4xl">
                {stat.value}
              </p>
              <div className="mx-auto mt-2 h-1 w-8 rounded bg-brand" />
              <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
