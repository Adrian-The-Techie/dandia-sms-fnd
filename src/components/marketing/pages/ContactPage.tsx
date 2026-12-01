'use client';

import { Mail, MapPin, Phone } from 'lucide-react';
import { useSiteContent } from '../SiteContentProvider';
import PageHero from '../PageHero';
import Contact from '../Contact';
import Faq from '../Faq';

export default function ContactPage() {
  const { content: c, loading } = useSiteContent();
  const { contact } = c;
  return (
    <>
      <PageHero
        hero={c.pageHeroes.contact}
        crumb="Contact"
        loading={loading}
        aside={
          <div className="rounded-[2rem] ring-[10px] ring-white/10 bg-white text-ink p-8 space-y-5">
            {contact.phone && <Row icon={<Phone size={20} />} label="Call us" value={contact.phone} href={`tel:${contact.phone.replace(/\s+/g, '')}`} />}
            <Row icon={<Mail size={20} />} label="Email us" value={contact.email} href={`mailto:${contact.email}`} />
            <Row icon={<MapPin size={20} />} label="Visit us" value={contact.address} />
          </div>
        }
      />
      <Contact contact={contact} />
      <Faq faq={c.faq} />
    </>
  );
}

function Row({ icon, label, value, href }: { icon: React.ReactNode; label: string; value: string; href?: string }) {
  const body = (
    <>
      <span className="dx-icon">{icon}</span>
      <span><span className="block text-sm text-muted">{label}</span><span className="block font-semibold break-all">{value}</span></span>
    </>
  );
  return href
    ? <a href={href} className="flex items-center gap-4 hover:text-brand transition-colors">{body}</a>
    : <div className="flex items-center gap-4">{body}</div>;
}
