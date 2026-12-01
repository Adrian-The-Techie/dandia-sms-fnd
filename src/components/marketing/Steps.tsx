import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Reveal from './Reveal';
import type { SiteContent } from './content';

const COLS: Record<number, string> = { 0: '', 1: 'max-w-md', 2: 'md:grid-cols-2 max-w-3xl', 3: 'md:grid-cols-3' };

export default function Steps({ steps }: { steps: SiteContent['steps'] }) {
  return (
    <section id="how-it-works" className="dx-section bg-white border-t border-line scroll-mt-20">
      <div className="dx-container">
        <Reveal className="text-center max-w-2xl mx-auto">
          <span className="dx-eyebrow">{steps.eyebrow}</span>
          <h2 className="dx-h2 mt-5 text-ink">{steps.title}</h2>
        </Reveal>

        <ol className={`relative mt-16 grid gap-6 mx-auto ${COLS[Math.min(steps.items.length, 3)]}`}>
          {/* connector line behind the numbers */}
          {steps.items.length > 1 && (
            <div className="hidden md:block absolute top-10 left-[16%] right-[16%] border-t-2 border-dashed border-brand-200" aria-hidden />
          )}
          {steps.items.map((s, i) => (
            <Reveal as="li" key={s.key} delay={0.1 * i} className="relative text-center px-4">
              <span className="relative mx-auto grid place-items-center size-20 rounded-full bg-white border border-line shadow-[0_10px_30px_-14px_rgba(15,23,42,0.25)]">
                <span className="grid place-items-center size-14 rounded-full bg-brand text-white text-xl font-bold">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </span>
              <h3 className="mt-7 text-xl font-bold text-ink">{s.title}</h3>
              <p className="mt-2.5 text-muted leading-relaxed max-w-xs mx-auto">{s.description}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={0.2} className="mt-14 text-center">
          <Link href="/register" className="dx-btn dx-btn-primary">
            Open an account <ArrowRight size={18} className="dx-arrow" aria-hidden />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
