'use client';

import { useSiteContent } from '../SiteContentProvider';
import PageHero from '../PageHero';
import { AboutStory, MissionVision } from '../AboutSections';
import WhyUs from '../WhyUs';
import LogoMarquee from '../LogoMarquee';
import CtaBand from '../CtaBand';

export default function AboutPage() {
  const { content: c, loading } = useSiteContent();
  const deliveryStat = c.hero.stats.find(s => /deliver/i.test(s.label));
  return (
    <>
      <PageHero hero={c.pageHeroes.about} crumb="About" loading={loading} aside={<StatsTile stats={c.hero.stats} />} />
      <AboutStory about={c.about} stat={deliveryStat} />
      <MissionVision about={c.about} />
      <WhyUs why={c.why} stats={c.hero.stats} link={{ label: 'Explore our services', href: '/services' }} />
      <LogoMarquee trustedBy={c.trustedBy} />
      <CtaBand cta={c.cta} contact={c.contact} />
    </>
  );
}

/** Shown beside the About hero until an image is set in the CMS. */
function StatsTile({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <div className="relative rounded-[2rem] ring-[10px] ring-white/10 bg-brand-900 p-8 lg:p-10 overflow-hidden">
      <div className="absolute inset-0 dx-dots" aria-hidden />
      <dl className="relative grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-6">
        {stats.slice(0, 3).map(s => (
          <div key={s.label} className="border-b border-white/10 pb-6 last:border-0 last:pb-0 sm:border-0 sm:pb-0 lg:border-b lg:pb-6">
            <dt className="text-4xl font-bold tracking-tight">{s.value}</dt>
            <dd className="mt-1 text-white/70">{s.label}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
