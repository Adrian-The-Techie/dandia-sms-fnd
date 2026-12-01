import Link from 'next/link';
import { ArrowRight, Check, Mail } from 'lucide-react';
import Reveal from './Reveal';
import type { SiteContent } from './content';

export default function CtaBand({ cta, contact }: { cta: SiteContent['cta']; contact: SiteContent['contact'] }) {
  const reach = contact.phone
    ? { label: `Call ${contact.phone}`, href: `tel:${contact.phone.replace(/\s+/g, '')}` }
    : { label: 'Email us', href: `mailto:${contact.email}` };

  return (
    <section className="py-20 lg:py-24 bg-white">
      <div className="dx-container">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-brand px-8 py-14 sm:px-14 lg:px-20 lg:py-20 text-white shadow-[0_30px_60px_-24px_rgba(5,53,101,0.6)]">
            <div className="absolute inset-0 dx-dots" aria-hidden />
            <div className="absolute -right-32 -bottom-40 size-[30rem] rounded-full border-[60px] border-white/[0.06]" aria-hidden />
            <div className="relative grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <h2 className="dx-h2">{cta.title}</h2>
                <ul className="mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-x-8 gap-y-3">
                  {cta.points.map(p => (
                    <li key={p} className="flex items-center gap-2.5 text-white/90">
                      <span className="grid place-items-center size-6 rounded-full bg-accent shrink-0"><Check size={14} strokeWidth={3} aria-hidden /></span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
                <Link href="/register" className="dx-btn dx-btn-accent">
                  Open an account <ArrowRight size={18} className="dx-arrow" aria-hidden />
                </Link>
                <a href={reach.href} className="dx-btn dx-btn-outline-light">
                  {!contact.phone && <Mail size={18} aria-hidden />} {reach.label}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
