'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useSiteContent } from '../SiteContentProvider';
import PageHero from '../PageHero';
import Services from '../Services';
import UseCases from '../UseCases';
import Steps from '../Steps';
import Faq from '../Faq';
import CtaBand from '../CtaBand';

export default function ServicesPage() {
  const { content: c, loading } = useSiteContent();
  return (
    <>
      <PageHero
        hero={c.pageHeroes.services}
        crumb="Services"
        loading={loading}
        actions={<>
          <Link href="/register" className="dx-btn dx-btn-accent">Open an account <ArrowRight size={18} className="dx-arrow" aria-hidden /></Link>
          <Link href="/pricing" className="dx-btn dx-btn-outline-light">See pricing</Link>
        </>}
      />
      <Services
        services={c.services}
        heading={{
          eyebrow: 'Choose your service',
          title: 'The right tool for every message',
          subtitle: c.services.subtitle,
        }}
        link={{ label: 'Talk to sales', href: '/contact' }}
      />
      <UseCases useCases={c.useCases} />
      <Steps steps={c.steps} />
      <Faq faq={c.faq} />
      <CtaBand cta={c.cta} contact={c.contact} />
    </>
  );
}
