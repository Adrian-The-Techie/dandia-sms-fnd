'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import Reveal from './Reveal';
import type { SiteContent } from './content';

export default function Faq({ faq }: { faq: SiteContent['faq'] }) {
  // undefined = untouched: keep the first question open, even after CMS items replace the built-in ones
  const [picked, setOpen] = useState<string | null | undefined>(undefined);
  const open = picked === undefined ? faq.items[0]?.key ?? null : picked;
  if (!faq.items.length) return null;

  return (
    <section id="faq" className="dx-section bg-white">
      <div className="dx-container grid lg:grid-cols-12 gap-12">
        <Reveal className="lg:col-span-4">
          <span className="dx-eyebrow">FAQ</span>
          <h2 className="dx-h2 mt-5 text-ink">{faq.title}</h2>
          <p className="dx-lead mt-5">
            Can’t find your answer? <Link href="/contact" className="font-semibold text-brand hover:underline">Talk to our team</Link>.
          </p>
        </Reveal>

        <div className="lg:col-span-8 space-y-3">
          {faq.items.map((f, i) => {
            const isOpen = open === f.key;
            return (
              <Reveal key={f.key} delay={0.05 * i}>
                <div className={`dx-card transition-colors ${isOpen ? 'border-brand-200 bg-brand-50' : ''}`}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : f.key)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-${f.key}`}
                      className="w-full flex items-center justify-between gap-6 px-6 py-5 text-left text-lg font-semibold text-ink"
                    >
                      {f.question}
                      <span className={`grid place-items-center size-9 shrink-0 rounded-full transition-all duration-300 ${
                        isOpen ? 'bg-accent text-white rotate-45' : 'bg-brand-100 text-brand'
                      }`}>
                        <Plus size={18} aria-hidden />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-${f.key}`}
                        initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 -mt-1 text-muted leading-relaxed whitespace-pre-line">{f.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
