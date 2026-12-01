import Link from 'next/link';
import { ArrowRight, CheckCheck } from 'lucide-react';
import { Icon } from './icons';
import Reveal from './Reveal';
import type { SiteContent } from './content';

export default function WhyUs({
  why, stats, link = { label: 'More about us', href: '/about' },
}: { why: SiteContent['why']; stats: SiteContent['hero']['stats']; link?: { label: string; href: string } }) {
  return (
    <section className="dx-section bg-white overflow-hidden">
      <div className="dx-container grid lg:grid-cols-12 gap-14 lg:gap-20 items-center">
        {/* Visual */}
        <Reveal className="lg:col-span-5 relative order-last lg:order-first">
          <div className="absolute -left-10 -top-10 size-48 dx-dots-brand rounded-3xl" aria-hidden />
          <div className="relative aspect-[4/5] max-w-md rounded-[2rem] overflow-hidden bg-brand shadow-[0_30px_70px_-25px_rgba(15,23,42,0.35)]">
            {why.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={why.image} alt="" className="absolute inset-0 size-full object-cover" />
            ) : (
              <div className="absolute inset-0 dx-dots p-8 lg:p-10 flex flex-col justify-end text-white">
                <div className="absolute -right-24 -top-24 size-80 rounded-full border-[56px] border-white/[0.06]" aria-hidden />
                <dl className="relative space-y-7">
                  {stats.map(s => (
                    <div key={s.label} className="border-b border-white/15 pb-6 last:border-0 last:pb-0">
                      <dt className="text-5xl font-bold tracking-tight">{s.value}</dt>
                      <dd className="mt-1 text-white/70">{s.label}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </div>
          <div className="animate-float absolute -right-2 sm:right-4 lg:-right-10 bottom-10 rounded-2xl bg-white px-5 py-4 shadow-[0_30px_60px_-20px_rgba(15,23,42,0.4)] flex items-center gap-3">
            <span className="size-10 rounded-xl bg-accent text-white grid place-items-center"><CheckCheck size={20} aria-hidden /></span>
            <div>
              <p className="text-sm font-semibold text-ink">Carrier-grade</p>
              <p className="text-xs text-muted">Direct network connections</p>
            </div>
          </div>
        </Reveal>

        {/* Copy */}
        <div className="lg:col-span-7">
          <Reveal>
            <span className="dx-eyebrow">{why.eyebrow}</span>
            <h2 className="dx-h2 mt-5 text-ink">{why.title}</h2>
            <p className="dx-lead mt-5 max-w-2xl">{why.subtitle}</p>
          </Reveal>

          <ul className="mt-12 grid gap-4">
            {why.items.map((w, i) => (
              <Reveal as="li" key={w.key} delay={0.08 * i}>
                <div className="dx-card dx-bracket dx-bracket-hover flex gap-5 p-6 transition-colors hover:bg-brand-50">
                  <span className="dx-icon"><Icon name={w.icon} /></span>
                  <div>
                    <h3 className="text-lg font-bold text-ink">{w.title}</h3>
                    <p className="mt-1.5 text-muted leading-relaxed">{w.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.2}>
            <Link href={link.href} className="mt-10 inline-flex items-center gap-2 font-semibold text-brand hover:gap-3 transition-all">
              {link.label} <ArrowRight size={18} aria-hidden />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
