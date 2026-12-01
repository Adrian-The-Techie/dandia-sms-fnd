import Link from 'next/link';
import { Check, CheckCheck, MessageSquareText } from 'lucide-react';
import type { ReactNode } from 'react';
import BrandLogo from '@/components/brand/BrandLogo';

const POINTS = ['Send from your own sender ID', 'Bulk sends with CSV import', 'Scheduled campaigns & delivery reports'];

/**
 * Split-screen layout for sign-in / sign-up / invite: a brand panel in the
 * landing-page style on the left (desktop only) and the form card on the right.
 */
export default function AuthShell({
  title, subtitle, children, footer, maxWidth = 420,
}: { title: string; subtitle?: string; children: ReactNode; footer?: ReactNode; maxWidth?: number }) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-brand-50 font-sans text-ink">
      {/* Brand panel */}
      <aside className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-brand text-white p-12 xl:p-16">
        <div className="absolute inset-0 dx-dots" aria-hidden />
        <div className="absolute -right-48 -top-48 size-[38rem] rounded-full border-[70px] border-white/[0.05]" aria-hidden />
        <div className="absolute -left-40 -bottom-56 size-[30rem] rounded-full border-[44px] border-white/[0.04]" aria-hidden />

        <Link href="/" className="relative self-start" aria-label="Back to Dandia SMS home">
          <BrandLogo onDark />
        </Link>

        <div className="relative max-w-lg">
          <span className="dx-eyebrow dx-eyebrow-light">Dandia SMS portal</span>
          <h2 className="mt-6 text-[clamp(2.25rem,3.6vw,3.25rem)] leading-[1.06] font-bold tracking-[-0.03em]">
            Reach <span className="dx-mark">every customer</span> in seconds.
          </h2>
          <ul className="mt-10 space-y-3.5">
            {POINTS.map(p => (
              <li key={p} className="flex items-center gap-3 text-white/85">
                <span className="grid place-items-center size-6 rounded-full bg-accent shrink-0"><Check size={14} strokeWidth={3} aria-hidden /></span>
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative flex items-end gap-4">
          <div className="animate-float w-[19rem] bg-white text-ink rounded-2xl p-4 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)]">
            <div className="flex items-center gap-3">
              <span className="size-10 rounded-xl bg-brand text-white grid place-items-center"><MessageSquareText size={18} aria-hidden /></span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold tracking-wide">MYBRAND</p>
                <p className="text-xs text-muted">Text message · now</p>
              </div>
              <span className="size-2 rounded-full bg-accent" />
            </div>
            <p className="mt-3 text-[13.5px] leading-snug text-ink/85">Your campaign “Weekend Offer” was delivered to 4,812 customers.</p>
          </div>
          <div className="animate-float-late mb-6 bg-accent text-white rounded-2xl px-5 py-4 shadow-[0_24px_50px_-18px_rgba(0,0,0,0.45)]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/85">Delivered</p>
            <p className="mt-0.5 text-2xl font-bold flex items-center gap-2"><CheckCheck size={22} aria-hidden />99%+</p>
          </div>
        </div>
      </aside>

      {/* Form */}
      <main className="flex flex-col items-center justify-center px-5 py-12 sm:px-8">
        <div className="w-full" style={{ maxWidth }}>
          <Link href="/" className="lg:hidden flex justify-center mb-10" aria-label="Back to Dandia SMS home">
            <BrandLogo />
          </Link>
          <div className="dx-card dx-bracket bg-white p-7 sm:p-9 shadow-[0_30px_60px_-34px_rgba(10,102,194,0.45)]">
            <h1 className="text-[1.75rem] font-bold tracking-[-0.03em] text-ink">{title}</h1>
            {subtitle && <p className="mt-1.5 mb-7 text-[15px] text-muted">{subtitle}</p>}
            {!subtitle && <div className="mb-7" />}
            {children}
          </div>
          {footer && <div className="mt-6 text-center text-sm text-muted">{footer}</div>}
        </div>
      </main>
    </div>
  );
}
