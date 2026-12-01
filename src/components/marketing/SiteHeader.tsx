'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, ChevronDown, Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import BrandLogo from '@/components/brand/BrandLogo';
import { Icon } from './icons';
import type { SiteContent } from './content';

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Contact', href: '/contact' },
];

export const serviceHref = (slug: string) => `/services#${slug}`;

export default function SiteHeader({ content }: { content: SiteContent }) {
  const { contact, services } = content;
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menus whenever the route changes
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
    setMenu(false);
  }

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));
  const openMenu = () => { if (closeTimer.current) clearTimeout(closeTimer.current); setMenu(true); };
  const closeMenuSoon = () => { closeTimer.current = setTimeout(() => setMenu(false), 120); };

  return (
    <>
      {/* Utility bar */}
      <div className="hidden md:block bg-brand-900 text-white/75 text-[13px]">
        <div className="dx-container flex items-center justify-between h-10">
          <div className="flex items-center gap-6">
            {contact.phone && (
              <a href={`tel:${contact.phone.replace(/\s+/g, '')}`} className="inline-flex items-center gap-2 hover:text-white transition-colors">
                <Phone size={14} aria-hidden /> {contact.phone}
              </a>
            )}
            <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2 hover:text-white transition-colors">
              <Mail size={14} aria-hidden /> {contact.email}
            </a>
            <span className="inline-flex items-center gap-2"><MapPin size={14} aria-hidden /> {contact.address}</span>
          </div>
          <Link href="/login" className="hover:text-white transition-colors">Client login</Link>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 bg-white/95 backdrop-blur-md transition-shadow duration-300 ${
          scrolled ? 'shadow-[0_10px_30px_-14px_rgba(15,23,42,0.25)]' : 'shadow-[0_1px_0_rgba(15,23,42,0.08)]'
        }`}
      >
        <nav className="dx-container relative flex items-center justify-between h-18 lg:h-20" aria-label="Main">
          <Link href="/" aria-label="Dandia SMS home" className="shrink-0">
            <BrandLogo compact />
          </Link>

          <ul className="hidden lg:flex items-center gap-1 text-[15px] font-medium">
            {NAV_LINKS.map(l => {
              const active = isActive(l.href);
              const cls = `inline-flex items-center gap-1 px-3.5 py-2 rounded-full transition-colors ${
                active ? 'text-brand bg-brand-50' : 'text-ink/80 hover:text-brand hover:bg-brand-50'
              }`;
              if (l.href !== '/services') {
                return (
                  <li key={l.href}>
                    <Link href={l.href} className={cls} aria-current={active ? 'page' : undefined}>{l.label}</Link>
                  </li>
                );
              }
              return (
                <li key={l.href} onMouseEnter={openMenu} onMouseLeave={closeMenuSoon}>
                  <div className="flex items-center">
                    <Link href={l.href} className={cls} aria-current={active ? 'page' : undefined}>
                      {l.label}
                    </Link>
                    <button
                      type="button"
                      onClick={() => setMenu(m => !m)}
                      aria-expanded={menu}
                      aria-controls="services-menu"
                      aria-label="Show services"
                      className="-ml-2 p-1.5 rounded-full text-ink/60 hover:text-brand"
                    >
                      <ChevronDown size={16} className={`transition-transform ${menu ? 'rotate-180' : ''}`} aria-hidden />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2.5">
            <Link href="/login" className="hidden sm:inline-flex dx-btn dx-btn-ghost dx-btn-sm">Log in</Link>
            <Link href="/register" className="hidden sm:inline-flex dx-btn dx-btn-primary dx-btn-sm">
              Get started <ArrowRight size={16} className="dx-arrow" aria-hidden />
            </Link>
            <button
              type="button"
              className="lg:hidden inline-flex items-center justify-center size-11 rounded-full border border-line text-ink hover:text-brand hover:border-brand transition-colors"
              onClick={() => setOpen(o => !o)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          {/* Services mega menu */}
          {menu && (
            <div
              id="services-menu"
              onMouseEnter={openMenu}
              onMouseLeave={closeMenuSoon}
              onKeyDown={e => { if (e.key === 'Escape') setMenu(false); }}
              className="hidden lg:block absolute left-1/2 top-full -translate-x-1/2 pt-2 w-[46rem]"
            >
              <div className="dx-card p-3 shadow-[0_30px_70px_-25px_rgba(15,23,42,0.35)]">
                <ul className="grid grid-cols-2 gap-1">
                  {services.items.slice(0, 8).map(s => (
                    <li key={s.key}>
                      <Link href={serviceHref(s.slug)} className="group flex gap-3.5 rounded-xl p-3 hover:bg-brand-50 transition-colors">
                        <span className="dx-icon size-11 group-hover:bg-brand group-hover:text-white transition-colors"><Icon name={s.icon} size={20} /></span>
                        <span className="min-w-0">
                          <span className="flex items-center gap-2 font-semibold text-ink">
                            {s.title}
                            {s.badge && <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">{s.badge}</span>}
                          </span>
                          <span className="mt-0.5 block text-[13px] leading-snug text-muted line-clamp-2">{s.description}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href="/services" className="mt-2 flex items-center justify-between rounded-xl bg-brand-50 px-4 py-3 text-sm font-semibold text-brand hover:bg-brand-100 transition-colors">
                  View all services <ArrowRight size={16} aria-hidden />
                </Link>
              </div>
            </div>
          )}
        </nav>

        {open && (
          <div id="mobile-nav" className="lg:hidden border-t border-line bg-white max-h-[calc(100vh-4.5rem)] overflow-y-auto">
            <div className="dx-container py-4 flex flex-col">
              {NAV_LINKS.map(l => (
                <Link key={l.href} href={l.href} aria-current={isActive(l.href) ? 'page' : undefined}
                   className={`py-3 font-medium border-b border-line last:border-0 ${isActive(l.href) ? 'text-brand' : 'text-ink/85 hover:text-brand'}`}>
                  {l.label}
                </Link>
              ))}
              <div className="grid grid-cols-2 gap-3 pt-4">
                <Link href="/login" className="dx-btn dx-btn-ghost">Log in</Link>
                <Link href="/register" className="dx-btn dx-btn-primary">Get started</Link>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
