import { ClipboardList, FileText, Rocket, PackageCheck } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { STEPS } from '../data/siteData';

const ICONS: Record<string, typeof ClipboardList> = {
  clipboardList: ClipboardList,
  fileText: FileText,
  rocket: Rocket,
  packageCheck: PackageCheck,
};

export default function HowItWorks() {
  return (
    <section id="process" className="bg-softgray py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How It Works"
          title="From Enquiry to First Dispatch in Four Steps"
        />
        <ol className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {STEPS.map((step, i) => {
            const Icon = ICONS[step.icon];
            return (
              <li key={step.title} className="relative text-center lg:text-left">
                {i < STEPS.length - 1 && (
                  <span
                    className="absolute left-full top-7 hidden h-0.5 w-full -translate-x-1/2 bg-line lg:block"
                    aria-hidden="true"
                  />
                )}
                <div className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-brand bg-white lg:mx-0">
                  <Icon size={24} className="text-brand" />
                  <span className="absolute -right-1.5 -top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-navy text-[11px] font-bold text-white">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold text-navy">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
