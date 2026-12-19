import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import SectionHeading from '../components/SectionHeading';
import { TEAM_MEMBERS, type TeamMember } from '../data/siteData';
import usePageMeta from '../hooks/usePageMeta';
import { PAGE_SEO } from '../data/seoData';

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

function TeamAvatar({ member }: { member: TeamMember }) {
  const [failed, setFailed] = useState(false);

  if (failed || !member.photo) {
    return (
      <div
        className="flex h-full w-full items-center justify-center bg-navy-dark text-3xl font-extrabold text-brand"
        aria-label={`${member.name} — ${member.post}`}
      >
        {getInitials(member.name)}
      </div>
    );
  }

  return (
    <img
      src={member.photo}
      alt={`${member.name} — ${member.post}, StorEdge Solutions`}
      onError={() => setFailed(true)}
      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
    />
  );
}

export default function TeamPage() {
  usePageMeta(PAGE_SEO.team);

  return (
    <>
      <PageHeader
        title="Our Team"
        subtitle="The leadership and operations team keeping your inventory safe and dispatches on schedule."
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Leadership & Operations"
            title="Meet the People Behind StorEdge"
            description="Dedicated warehousing and logistics professionals across Maharashtra."
          />

          {/* Flex-wrap grid accommodates 4 or 5+ members cleanly centered */}
          <div className="mt-12 flex flex-wrap justify-center gap-6">
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.id}
                className="group relative flex w-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition-all hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] xl:w-[calc(25%-1.125rem)]"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-navy-dark">
                  <TeamAvatar member={member} />
                  <span
                    className="pointer-events-none absolute right-0 top-0 h-14 w-14 bg-brand/90 [clip-path:polygon(100%_0,100%_100%,0_0)]"
                    aria-hidden="true"
                  />
                </div>
                <div className="flex flex-1 flex-col items-center p-6 text-center">
                  <h3 className="text-lg font-extrabold text-navy">{member.name}</h3>
                  <div className="mt-2 h-1 w-8 rounded bg-brand" />
                  <p className="mt-3 text-sm font-semibold text-slate-600">{member.post}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
