'use client';

import Link from 'next/link';
import type { CSSProperties } from 'react';
import { ArrowRight, CheckCheck, MessageSquareText, LogIn } from 'lucide-react';
import Highlighted from './Highlighted';
import PhoneMock, { SmsBubble } from './PhoneMock';
import type { SiteContent } from './content';

export default function Hero({ hero, loading }: { hero: SiteContent['hero']; loading: boolean }) {
  return (
    <section className="relative bg-brand text-white overflow-hidden">
      <div className="absolute inset-0 dx-dots" aria-hidden />
      <div className="absolute -right-48 -top-48 size-[38rem] rounded-full border-[70px] border-white/[0.05]" aria-hidden />
      <div className="absolute -left-32 bottom-[-18rem] size-[30rem] rounded-full border-[44px] border-white/[0.04]" aria-hidden />

      <div className="relative dx-container grid lg:grid-cols-12 gap-16 items-center pt-14 pb-24 lg:pt-20 lg:pb-28">
        <div className="lg:col-span-6">
          <span className="dx-rise dx-eyebrow dx-eyebrow-light" style={{ '--d': '0s' } as CSSProperties}>{hero.eyebrow}</span>

          <div className={`dx-cms ${loading ? 'dx-pending' : ''}`}>
            <h1 className="dx-h1 mt-6 text-white">
              <Highlighted text={hero.title} highlight={hero.highlight} />
            </h1>
            <p className="mt-7 text-lg lg:text-xl leading-relaxed text-white/80 max-w-xl">
              {hero.subtitle}
            </p>
          </div>

          <div className="dx-rise mt-10 flex flex-wrap gap-3" style={{ '--d': '0.3s' } as CSSProperties}>
            <Link href={hero.primaryCta.href} className="dx-btn dx-btn-accent">
              {hero.primaryCta.label} <ArrowRight size={18} className="dx-arrow" aria-hidden />
            </Link>
            <Link href={hero.secondaryCta.href} className="dx-btn dx-btn-outline-light">
              <LogIn size={18} aria-hidden /> {hero.secondaryCta.label}
            </Link>
          </div>

          <dl
            className={`dx-cms mt-14 grid grid-cols-3 gap-6 max-w-lg border-t border-white/15 pt-8 ${loading ? 'dx-pending' : ''}`}
          >
            {hero.stats.slice(0, 3).map(s => (
              <div key={s.label}>
                <dt className="text-3xl lg:text-4xl font-bold tracking-tight text-white">{s.value}</dt>
                <dd className="mt-1.5 text-sm leading-snug text-white/65">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Visual */}
        <div className="dx-rise lg:col-span-6 relative" style={{ '--d': '0.15s' } as CSSProperties}>
          <div className="relative aspect-[4/5] max-w-md lg:max-w-lg ml-auto mr-4 sm:mr-8 lg:mr-0 rounded-[2rem] overflow-hidden ring-[10px] ring-white/10 bg-brand-700">
            {hero.image ? (
              // CMS media are presigned S3 URLs that change per request, so next/image caching does not apply.
              // eslint-disable-next-line @next/next/no-img-element
              <img src={hero.image} alt="" className="absolute inset-0 size-full object-cover" />
            ) : (
              <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-brand-700 to-brand-900">
                <div className="absolute inset-0 dx-dots" aria-hidden />
                <PhoneMock sender="DANDIA" className="relative scale-90 sm:scale-100">
                  <SmsBubble text="Welcome to Dandia SMS! Your account is ready — register a sender ID to start sending." time="09:12" />
                  <SmsBubble text="Your sender ID MYBRAND has been approved. Happy sending!" time="09:40" />
                </PhoneMock>
              </div>
            )}
          </div>

          <div className="animate-float absolute left-0 lg:-left-6 top-8 sm:top-12 w-[16.5rem] sm:w-[19rem] bg-white text-ink rounded-2xl p-4 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)]">
            <div className="flex items-center gap-3">
              <span className="size-10 rounded-xl bg-brand text-white grid place-items-center"><MessageSquareText size={18} aria-hidden /></span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold tracking-wide">MYSHOP</p>
                <p className="text-xs text-muted">Text message · now</p>
              </div>
              <span className="size-2 rounded-full bg-accent" />
            </div>
            <p className="mt-3 text-[13.5px] leading-snug text-ink/85">
              New stock in today! Show this SMS for 10% off everything until Sunday.
            </p>
          </div>

          <div className="animate-float-late absolute right-0 lg:-right-4 bottom-10 bg-accent text-white rounded-2xl px-5 py-4 shadow-[0_24px_50px_-18px_rgba(0,0,0,0.45)]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/85">Delivered</p>
            <p className="mt-0.5 text-3xl font-bold flex items-center gap-2">
              <CheckCheck size={26} aria-hidden />
              {/* only reuse a stat that is actually about delivery */}
              {hero.stats.find(s => /deliver/i.test(s.label))?.value ?? 'Sent'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
