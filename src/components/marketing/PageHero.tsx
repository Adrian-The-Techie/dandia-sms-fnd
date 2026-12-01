'use client';

import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import type { CSSProperties, ReactNode } from 'react';
import Highlighted from './Highlighted';
import type { PageHeroContent } from './content';

/**
 * Compact blue banner for inner pages: breadcrumb, eyebrow, highlighted title, lead.
 * The right column shows the CMS image if there is one, otherwise `aside`.
 */
export default function PageHero({
  hero, crumb, loading, actions, aside,
}: { hero: PageHeroContent; crumb: string; loading?: boolean; actions?: ReactNode; aside?: ReactNode }) {
  const visual = hero.image ? (
    <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden ring-[10px] ring-white/10">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={hero.image} alt="" className="absolute inset-0 size-full object-cover" />
    </div>
  ) : aside;

  return (
    <section className="relative bg-brand text-white overflow-hidden">
      <div className="absolute inset-0 dx-dots" aria-hidden />
      <div className="absolute -right-40 -bottom-56 size-[30rem] rounded-full border-[60px] border-white/[0.05]" aria-hidden />

      <div className={`relative dx-container py-16 lg:py-24 grid gap-12 items-center ${visual ? 'lg:grid-cols-12' : ''}`}>
        <div className={visual ? 'lg:col-span-7' : 'max-w-3xl'}>
          <nav className="flex items-center gap-2 text-sm text-white/60" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight size={12} aria-hidden />
            <span className="text-white/90" aria-current="page">{crumb}</span>
          </nav>
          <div className="dx-rise mt-8" style={{ '--d': '0s' } as CSSProperties}><span className="dx-eyebrow dx-eyebrow-light">{hero.eyebrow}</span></div>

          <div className={`dx-cms ${loading ? 'dx-pending' : ''}`}>
            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.04] tracking-[-0.03em] text-white">
              <Highlighted text={hero.title} highlight={hero.highlight} />
            </h1>
            <p className="mt-6 text-lg lg:text-xl leading-relaxed text-white/80 max-w-2xl">
              {hero.subtitle}
            </p>
          </div>
          {actions && <div className="dx-rise mt-9 flex flex-wrap gap-3" style={{ '--d': '0.24s' } as CSSProperties}>{actions}</div>}
        </div>

        {visual && (
          <div className="dx-rise lg:col-span-5" style={{ '--d': '0.12s' } as CSSProperties}>{visual}</div>
        )}
      </div>
    </section>
  );
}
