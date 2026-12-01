import Link from 'next/link';
import { ArrowRight, Headset } from 'lucide-react';
import { Icon } from './icons';
import Reveal from './Reveal';
import type { ServiceItem, SiteContent } from './content';

interface Heading { eyebrow: string; title: string; subtitle: string }

/**
 * Services grid. `heading` overrides the CMS section heading (the Services page
 * uses its own), `link` is the button beside the heading.
 */
export default function Services({
  services, heading, link = { label: 'Explore all services', href: '/services' },
}: { services: SiteContent['services']; heading?: Heading; link?: { label: string; href: string } }) {
  const h = heading ?? services;
  const items = [...services.items].sort((a, b) => Number(b.featured) - Number(a.featured));
  const [featured, ...rest] = items;

  // Featured card spans 2 of 3 columns; a support tile fills whatever is left of the last row.
  const used = (featured ? 2 : 0) + rest.length;
  const fill = (3 - (used % 3)) % 3 || 3;

  return (
    <section className="dx-section bg-brand-50">
      <div className="dx-container">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <Reveal className="max-w-2xl">
            <span className="dx-eyebrow">{h.eyebrow}</span>
            <h2 className="dx-h2 mt-5 text-ink">{h.title}</h2>
            <p className="dx-lead mt-5">{h.subtitle}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <Link href={link.href} className="dx-btn dx-btn-ghost bg-white">
              {link.label} <ArrowRight size={18} className="dx-arrow" aria-hidden />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featured && (
            <Reveal className="md:col-span-2 scroll-mt-28" id={featured.slug}>
              <FeaturedCard item={featured} />
            </Reveal>
          )}
          {rest.map((s, i) => (
            <Reveal key={s.key} delay={0.05 * (i % 3)} id={s.slug} className="scroll-mt-28">
              <ServiceCard item={s} />
            </Reveal>
          ))}
          <Reveal className={fill === 3 ? 'md:col-span-2 lg:col-span-3' : fill === 2 ? 'md:col-span-2' : ''}>
            <SupportTile wide={fill > 1} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Badge({ children, tone = 'accent' }: { children: React.ReactNode; tone?: 'accent' | 'brand' }) {
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.08em] ${
      tone === 'accent' ? 'bg-accent text-white' : 'bg-brand-100 text-brand'
    }`}>
      {children}
    </span>
  );
}

function FeaturedCard({ item }: { item: ServiceItem }) {
  return (
    <article className="dx-card dx-bracket h-full grid sm:grid-cols-2 overflow-hidden shadow-[0_30px_60px_-34px_rgba(10,102,194,0.45)]">
      <div className="p-8 lg:p-10 flex flex-col">
        <div className="flex items-center gap-3">
          <span className="dx-icon"><Icon name={item.icon} /></span>
          {item.badge && <Badge>{item.badge}</Badge>}
        </div>
        <h3 className="mt-7 text-2xl lg:text-3xl font-bold text-ink">{item.title}</h3>
        <p className="mt-3 text-muted leading-relaxed">{item.description}</p>
        <Link href="/register" className="mt-auto pt-8 inline-flex items-center gap-2 font-semibold text-brand hover:gap-3 transition-all">
          Start sending <ArrowRight size={18} aria-hidden />
        </Link>
      </div>
      <div className="relative min-h-56 bg-brand overflow-hidden">
        {item.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.image} alt="" className="absolute inset-0 size-full object-cover" />
        ) : (
          <div className="absolute inset-0 dx-dots grid place-items-center p-8">
            <div className="w-full max-w-60 space-y-3">
              {['Message sent to 12,480 recipients', 'Delivered · 12,371', 'Pending · 109'].map((t, i) => (
                <div key={t} className={`rounded-xl px-4 py-3 text-sm font-medium shadow-[0_24px_50px_-18px_rgba(0,0,0,0.45)] ${
                  i === 0 ? 'bg-white text-ink' : i === 1 ? 'bg-accent text-white ml-6' : 'bg-white/15 text-white ml-12'
                }`}>{t}</div>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

function ServiceCard({ item }: { item: ServiceItem }) {
  return (
    <article className="dx-card dx-bracket dx-bracket-hover h-full p-7 lg:p-8 flex flex-col transition-shadow hover:shadow-[0_30px_60px_-30px_rgba(10,102,194,0.4)]">
      <div className="flex items-start justify-between gap-3">
        <span className="dx-icon"><Icon name={item.icon} /></span>
        {item.badge ? <Badge>{item.badge}</Badge> : item.tag ? <Badge tone="brand">{item.tag}</Badge> : null}
      </div>
      <h3 className="mt-6 text-xl font-bold text-ink">{item.title}</h3>
      <p className="mt-2.5 text-[15px] text-muted leading-relaxed">{item.description}</p>
    </article>
  );
}

function SupportTile({ wide }: { wide: boolean }) {
  return (
    <Link href="/contact" className="group relative h-full min-h-56 flex flex-col justify-end overflow-hidden rounded-[1.25rem] bg-brand-900 p-8 text-white">
      <div className="absolute inset-0 dx-dots" aria-hidden />
      <div className="absolute -right-20 -top-20 size-72 rounded-full border-[44px] border-white/[0.05]" aria-hidden />
      <div className={`relative ${wide ? 'sm:flex sm:items-end sm:justify-between gap-8' : ''}`}>
        <div>
          <Headset size={30} className="text-accent" aria-hidden />
          <p className="mt-5 text-4xl font-bold tracking-tight">1:1</p>
          <p className="mt-1 text-white/75">Personal support from our Nairobi team</p>
        </div>
        <span className="mt-6 sm:mt-0 dx-btn dx-btn-white dx-btn-sm shrink-0">
          Talk to us <ArrowRight size={16} className="dx-arrow" aria-hidden />
        </span>
      </div>
    </Link>
  );
}
