import Link from 'next/link';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import BrandLogo from '@/components/brand/BrandLogo';
import { NAV_LINKS, serviceHref } from './SiteHeader';
import type { SiteContent } from './content';

export function whatsappHref(n: string) {
  return `https://wa.me/${n.replace(/[^\d]/g, '')}`;
}

export default function SiteFooter({ content }: { content: SiteContent }) {
  const { contact, services } = content;
  return (
    <footer className="relative bg-brand-900 text-white/70 overflow-hidden">
      <div className="absolute inset-0 dx-dots opacity-60" aria-hidden />
      <div className="absolute -left-40 -bottom-56 size-[34rem] rounded-full border-[60px] border-white/[0.04]" aria-hidden />

      <div className="relative dx-container pt-20 pb-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <BrandLogo onDark />
            <p className="mt-6 max-w-sm leading-relaxed">{content.footerTagline}</p>
            {contact.whatsapp && (
              <a href={whatsappHref(contact.whatsapp)} target="_blank" rel="noopener noreferrer"
                 className="mt-6 dx-btn dx-btn-outline-light dx-btn-sm">
                <MessageCircle size={16} aria-hidden /> Chat on WhatsApp
              </a>
            )}
          </div>

          <FooterCol title="Company" className="lg:col-span-2">
            {NAV_LINKS.filter(l => l.href !== '/').map(l => (
              <li key={l.href}><Link href={l.href} className="hover:text-white transition-colors">{l.label === 'About' ? 'About us' : l.label}</Link></li>
            ))}
            <li><Link href="/login" className="hover:text-white transition-colors">Client login</Link></li>
          </FooterCol>

          <FooterCol title="Services" className="lg:col-span-3">
            {services.items.slice(0, 7).map(s => (
              <li key={s.key}><Link href={serviceHref(s.slug)} className="hover:text-white transition-colors">{s.title}</Link></li>
            ))}
          </FooterCol>

          <FooterCol title="Talk to us" className="lg:col-span-3">
            {contact.phone && (
              <li><a href={`tel:${contact.phone.replace(/\s+/g, '')}`} className="inline-flex gap-2.5 hover:text-white transition-colors"><Phone size={16} className="mt-0.5 text-accent" aria-hidden />{contact.phone}</a></li>
            )}
            <li><a href={`mailto:${contact.email}`} className="inline-flex gap-2.5 hover:text-white transition-colors break-all"><Mail size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden />{contact.email}</a></li>
            <li className="inline-flex gap-2.5"><MapPin size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden />{contact.address}</li>
          </FooterCol>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-3 text-sm text-white/55">
          <p>© {new Date().getFullYear()} Dandia Holdings Ltd. All rights reserved.</p>
          <p>Bulk SMS · Campaigns · Sender IDs</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, className, children }: { title: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <h3 className="text-white font-semibold text-base">{title}</h3>
      <ul className="mt-5 space-y-3 text-[15px]">{children}</ul>
    </div>
  );
}
