import { CircleCheck, Eye, Send, Target, TrendingUp } from 'lucide-react';
import Highlighted from './Highlighted';
import PhoneMock, { SmsBubble } from './PhoneMock';
import Reveal from './Reveal';
import type { SiteContent } from './content';

type About = SiteContent['about'];

/** "Who we are": visual with a floating stat card, story copy and focus-area chips. */
export function AboutStory({ about, stat }: { about: About; stat?: { value: string; label: string } }) {
  return (
    <section className="dx-section bg-white overflow-hidden">
      <div className="dx-container grid lg:grid-cols-2 gap-14 lg:gap-24 items-center">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] rounded-[2rem] overflow-hidden bg-brand-100">
            {about.storyImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={about.storyImage} alt="" className="absolute inset-0 size-full object-cover" />
            ) : (
              <div className="absolute inset-0 dx-dots-brand grid place-items-center">
                <PhoneMock sender="DANDIA" className="scale-90 sm:scale-100">
                  <SmsBubble text="Hi Jane, your order #4821 has been dispatched and will arrive today." time="10:02" />
                  <SmsBubble text="Your verification code is 482913. It expires in 5 minutes." time="10:15" />
                  <SmsBubble text="Reminder: your appointment is tomorrow at 10:00 AM." time="now" />
                </PhoneMock>
              </div>
            )}
          </div>
          {stat && (
            <div className="absolute -bottom-6 -right-2 sm:-right-6 bg-white rounded-2xl p-5 pr-7 flex items-center gap-4 border border-line shadow-[0_30px_60px_-24px_rgba(15,23,42,0.35)]">
              <span className="size-12 rounded-xl bg-accent text-white grid place-items-center"><TrendingUp size={22} aria-hidden /></span>
              <div>
                <p className="text-3xl font-bold tracking-tight text-ink">{stat.value}</p>
                <p className="text-sm text-muted">{stat.label}</p>
              </div>
            </div>
          )}
        </Reveal>

        <Reveal delay={0.1}>
          <span className="dx-eyebrow">{about.storyEyebrow}</span>
          <h2 className="dx-h2 mt-5 text-ink">
            <AccentText text={about.storyTitle} highlight={about.storyHighlight} />
          </h2>
          <div className="mt-6 space-y-4 text-[17px] leading-[1.75] text-muted">
            {about.storyBody.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          {about.focusAreas.length > 0 && (
            <ul className="mt-8 grid sm:grid-cols-2 gap-3">
              {about.focusAreas.map(f => (
                <li key={f} className="flex items-center gap-3 rounded-xl bg-brand-50 px-4 py-3 font-medium text-ink">
                  <CircleCheck size={18} className="text-brand shrink-0" aria-hidden />{f}
                </li>
              ))}
            </ul>
          )}
        </Reveal>
      </div>
    </section>
  );
}

/** On light backgrounds the highlighted phrase is coloured, not boxed (as on the reference site). */
function AccentText({ text, highlight }: { text: string; highlight?: string }) {
  const i = highlight ? text.toLowerCase().indexOf(highlight.toLowerCase()) : -1;
  if (!highlight || i < 0) return <Highlighted text={text} />;
  return <>{text.slice(0, i)}<span className="text-brand">{text.slice(i, i + highlight.length)}</span>{text.slice(i + highlight.length)}</>;
}

/** Three tiles: picture (or brand tile), mission (blue), vision (red). */
export function MissionVision({ about }: { about: About }) {
  return (
    <section className="pb-20 lg:pb-28 bg-white">
      <div className="dx-container grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <Reveal className="relative min-h-80 rounded-[2rem] overflow-hidden md:col-span-2 lg:col-span-1 bg-brand-900">
          {about.tileImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={about.tileImage} alt="" className="absolute inset-0 size-full object-cover" />
          ) : (
            <div className="absolute inset-0 dx-dots flex flex-col justify-end p-9 lg:p-11 text-white">
              <div className="absolute -right-16 -top-16 size-64 rounded-full border-[40px] border-white/[0.06]" aria-hidden />
              <Send size={34} className="text-accent" aria-hidden />
              <p className="mt-6 text-2xl font-bold leading-snug tracking-tight">Built in Nairobi for organisations across Kenya.</p>
            </div>
          )}
        </Reveal>
        <Reveal delay={0.08} className="relative overflow-hidden rounded-[2rem] p-9 lg:p-11 flex flex-col bg-brand text-white min-h-80">
          <div className="absolute inset-0 dx-dots" aria-hidden />
          <span className="relative size-14 rounded-2xl grid place-items-center bg-white/10 text-white"><Target size={26} aria-hidden /></span>
          <p className="relative mt-10 text-sm font-semibold uppercase tracking-[0.14em] text-white/65">Our mission</p>
          <p className="relative mt-3 text-2xl lg:text-[1.75rem] font-bold leading-snug tracking-tight">{about.mission}</p>
        </Reveal>
        <Reveal delay={0.16} className="relative overflow-hidden rounded-[2rem] p-9 lg:p-11 flex flex-col bg-accent text-white min-h-80">
          <span className="relative size-14 rounded-2xl grid place-items-center bg-white text-accent"><Eye size={26} aria-hidden /></span>
          <p className="relative mt-10 text-sm font-semibold uppercase tracking-[0.14em] text-white/75">Our vision</p>
          <p className="relative mt-3 text-2xl lg:text-[1.75rem] font-bold leading-snug tracking-tight">{about.vision}</p>
        </Reveal>
      </div>
    </section>
  );
}
