import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { FAQS } from '../data/siteData';
import usePageMeta from '../hooks/usePageMeta';
import { PAGE_SEO } from '../data/seoData';

const TAB_NAMES = Object.keys(FAQS);

export default function FaqPage() {
  usePageMeta(PAGE_SEO.faq);
  const [tab, setTab] = useState(TAB_NAMES[0]);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      <PageHeader
        title="Frequently Asked Questions"
        subtitle="Cannot find your answer? Call us or send an enquiry — we reply within one business day."
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center gap-2" role="tablist" aria-label="FAQ categories">
            {TAB_NAMES.map((name) => (
              <button
                key={name}
                role="tab"
                aria-selected={tab === name}
                onClick={() => {
                  setTab(name);
                  setOpenIndex(0);
                }}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-colors sm:px-5 sm:text-sm ${
                  tab === name
                    ? 'bg-navy text-white'
                    : 'border border-line bg-white text-slate-600 hover:border-navy'
                }`}
              >
                {name}
              </button>
            ))}
          </div>

          <div className="mt-8 space-y-3" role="tabpanel" aria-label={`${tab} questions`}>
            {FAQS[tab].map((item, i) => {
              const isOpen = openIndex === i;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-xl border border-line bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left shadow-sm sm:px-6"
                  >
                    <span className="text-sm font-bold text-navy sm:text-base">{item.q}</span>
                    <ChevronDown
                      size={20}
                      className={`shrink-0 text-brand transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600 sm:px-6">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA */}
          <div className="mt-14 rounded-2xl bg-navy px-6 py-10 text-center sm:px-10">
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
              Still Have Questions?
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-300">
              Send us your requirement and our team will get back with a tailored answer and
              a custom quote.
            </p>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-md bg-brand px-6 py-3 text-base font-bold text-white transition-colors hover:bg-brand-dark"
            >
              Contact Us
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
