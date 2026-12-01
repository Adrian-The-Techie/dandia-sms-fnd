'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import Reveal from './Reveal';
import type { PriceTier, SiteContent } from './content';

const VOLUMES = [1_000, 5_000, 10_000, 25_000, 50_000, 100_000, 200_000, 500_000, 1_000_000, 2_500_000, 5_000_000, 10_000_000];
const PRESETS = [1_000, 100_000, 1_000_000, 10_000_000];

const fmtInt = (n: number) => n.toLocaleString('en-KE');
const fmtShort = (n: number) => (n >= 1_000_000 ? `${n / 1_000_000}M` : n >= 1_000 ? `${n / 1_000}K` : String(n));
const fmtMoney = (n: number) => n.toLocaleString('en-KE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const priceFor = (tiers: PriceTier[], volume: number) =>
  [...tiers].reverse().find(t => volume >= t.min)?.price ?? tiers[0].price;

/**
 * Pricing teaser. The calculator and table only render when price tiers are entered
 * in the CMS (SMS Site → PriceTiers); until then a contact panel is shown instead,
 * so the site never publishes made-up prices.
 */
export default function Pricing({
  pricing, contactEmail, teaser = false,
}: { pricing: SiteContent['pricing']; contactEmail: string; teaser?: boolean }) {
  const { tiers, currency } = pricing;
  return (
    <section className="dx-section bg-brand-50">
      <div className="dx-container grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <Reveal className="lg:col-span-5">
          <span className="dx-eyebrow">{pricing.eyebrow}</span>
          <h2 className="dx-h2 mt-5 text-ink">{pricing.title}</h2>
          <p className="dx-lead mt-5">{pricing.subtitle}</p>
          <ul className="mt-8 space-y-3">
            {[
              'Top up from the portal whenever you need',
              'Your unit balance is always visible',
              ...(tiers.length > 1 ? ['Lower rates as your volume grows'] : []),
            ].map(t => (
              <li key={t} className="flex gap-3 text-ink/85">
                <span className="mt-0.5 grid place-items-center size-6 rounded-full bg-accent text-white shrink-0"><Check size={14} strokeWidth={3} /></span>{t}
              </li>
            ))}
          </ul>
          {teaser && (
            <Link href="/pricing" className="mt-10 inline-flex items-center gap-2 font-semibold text-brand hover:gap-3 transition-all">
              See all pricing <ArrowRight size={18} aria-hidden />
            </Link>
          )}
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          {tiers.length ? (
            <Calculator tiers={tiers} currency={currency} note={pricing.note} />
          ) : (
            <div className="dx-card dx-bracket p-8 lg:p-10 shadow-[0_30px_60px_-34px_rgba(10,102,194,0.45)]">
              <h3 className="text-2xl font-bold text-ink">Simple, unit-based pricing</h3>
              <p className="mt-3 text-muted leading-relaxed">
                Buy SMS units for your organisation and every message you send is deducted from your balance.
                Tell us how many messages you send each month and we will send you our current rates.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/contact" className="dx-btn dx-btn-primary">Ask for a quote <ArrowRight size={18} className="dx-arrow" aria-hidden /></Link>
                <a href={`mailto:${contactEmail}?subject=SMS%20pricing`} className="dx-btn dx-btn-ghost">Email sales</a>
              </div>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}

function Calculator({ tiers, currency, note }: { tiers: PriceTier[]; currency: string; note?: string }) {
  const [i, setI] = useState(4);
  const volume = VOLUMES[i];
  const price = priceFor(tiers, volume);
  const fill = `${(i / (VOLUMES.length - 1)) * 100}%`;

  const rows = useMemo(
    () => tiers.map((t, k) => ({ ...t, max: tiers[k + 1] ? tiers[k + 1].min - 1 : undefined })),
    [tiers],
  );

  return (
    <div className="dx-card overflow-hidden shadow-[0_30px_60px_-34px_rgba(10,102,194,0.45)]">
      <div className="p-8 lg:p-10">
        <div className="flex items-baseline justify-between gap-4">
          <label htmlFor="sms-volume" className="font-semibold text-ink">Messages per month</label>
          <span className="text-2xl font-bold text-brand">{fmtInt(volume)}{i === VOLUMES.length - 1 ? '+' : ''}</span>
        </div>
        <input
          id="sms-volume" type="range" min={0} max={VOLUMES.length - 1} step={1} value={i}
          onChange={e => setI(Number(e.target.value))}
          aria-valuetext={`${fmtInt(volume)} messages`}
          className="dx-range mt-6" style={{ ['--fill' as string]: fill }}
        />
        <div className="mt-5 flex flex-wrap gap-2">
          {PRESETS.map(p => (
            <button key={p} type="button" onClick={() => setI(VOLUMES.indexOf(p))}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold border transition-colors ${
                volume === p ? 'bg-brand text-white border-brand' : 'border-line text-ink/80 hover:border-brand hover:text-brand'
              }`}>
              {fmtShort(p)}
            </button>
          ))}
        </div>

        <div className="mt-8 grid sm:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-brand-50 p-5">
            <p className="text-sm text-muted">Price per SMS</p>
            <p className="mt-1 text-3xl font-bold text-ink">{currency} {fmtMoney(price)}</p>
          </div>
          <div className="rounded-2xl bg-brand p-5 text-white">
            <p className="text-sm text-white/70">Estimated monthly cost</p>
            <p className="mt-1 text-3xl font-bold">{currency} {fmtMoney(price * volume)}</p>
          </div>
        </div>
      </div>

      <table className="w-full text-left text-[15px] border-t border-line">
        <thead className="bg-brand-50 text-xs uppercase tracking-[0.08em] text-muted">
          <tr><th className="px-8 lg:px-10 py-3 font-semibold">Monthly volume</th><th className="px-8 lg:px-10 py-3 font-semibold text-right">Price per SMS</th></tr>
        </thead>
        <tbody>
          {rows.map(r => {
            const current = volume >= r.min && (r.max === undefined || volume <= r.max);
            return (
              <tr key={r.min} className={`border-t border-line ${current ? 'bg-accent-100' : ''}`}>
                <td className="px-8 lg:px-10 py-3.5 text-ink">
                  {r.max === undefined ? `${fmtInt(r.min)}+` : `${fmtInt(r.min)} – ${fmtInt(r.max)}`}
                </td>
                <td className={`px-8 lg:px-10 py-3.5 text-right font-semibold ${current ? 'text-accent-600' : 'text-ink'}`}>
                  {currency} {fmtMoney(r.price)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="px-8 lg:px-10 py-5 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {note ? <p className="text-sm text-muted">{note}</p> : <span />}
        <Link href="/register" className="dx-btn dx-btn-primary dx-btn-sm shrink-0">Get started <ArrowRight size={16} className="dx-arrow" aria-hidden /></Link>
      </div>
    </div>
  );
}
