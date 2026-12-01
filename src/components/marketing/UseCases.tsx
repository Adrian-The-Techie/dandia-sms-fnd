'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import PhoneMock, { SmsBubble } from './PhoneMock';
import Reveal from './Reveal';
import type { SiteContent } from './content';

export default function UseCases({ useCases }: { useCases: SiteContent['useCases'] }) {
  const [tab, setTab] = useState(0);
  const items = useCases.items;
  const active = items[Math.min(tab, items.length - 1)];
  if (!active) return null;

  return (
    <section className="dx-section relative bg-brand text-white overflow-hidden">
      <div className="absolute inset-0 dx-dots" aria-hidden />
      <div className="absolute -left-52 -bottom-52 size-[36rem] rounded-full border-[70px] border-white/[0.04]" aria-hidden />

      <div className="relative dx-container grid lg:grid-cols-12 gap-14 items-center">
        <div className="lg:col-span-6">
          <Reveal>
            <span className="dx-eyebrow dx-eyebrow-light">{useCases.eyebrow}</span>
            <h2 className="dx-h2 mt-5">{useCases.title}</h2>
            <p className="mt-5 text-lg leading-relaxed text-white/75 max-w-xl">{useCases.subtitle}</p>
          </Reveal>

          <Reveal delay={0.1}>
            <div role="tablist" aria-label={useCases.title} className="mt-10 flex flex-wrap gap-2.5">
              {items.map((u, i) => (
                <button
                  key={u.key}
                  role="tab"
                  type="button"
                  id={`uc-tab-${u.key}`}
                  aria-selected={i === tab}
                  aria-controls="uc-panel"
                  onClick={() => setTab(i)}
                  className={`rounded-full px-5 py-2.5 text-[15px] font-semibold border-[1.5px] transition-colors ${
                    i === tab ? 'bg-white text-brand border-white' : 'border-white/30 text-white hover:border-white'
                  }`}
                >
                  {u.label}
                </button>
              ))}
            </div>
          </Reveal>

          <div id="uc-panel" role="tabpanel" aria-labelledby={`uc-tab-${active.key}`} className="mt-8 min-h-20 max-w-lg">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={active.key}
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="text-white/85 leading-relaxed border-l-4 border-accent pl-5"
              >
                {active.description}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        <Reveal delay={0.15} className="lg:col-span-6 flex justify-center lg:justify-end">
          <div className="relative">
            <div className="absolute -inset-10 rounded-full bg-white/[0.06] blur-2xl" aria-hidden />
            <PhoneMock sender={active.sender} className="relative">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active.key}
                  initial={{ opacity: 0, y: 16, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}
                >
                  <SmsBubble text={active.message} />
                </motion.div>
              </AnimatePresence>
            </PhoneMock>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
