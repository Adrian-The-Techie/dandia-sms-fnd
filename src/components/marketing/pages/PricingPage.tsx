'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useSiteContent } from '../SiteContentProvider';
import PageHero from '../PageHero';
import Pricing from '../Pricing';
import Faq from '../Faq';
import CtaBand from '../CtaBand';

export default function PricingPage() {
  const { content: c, loading } = useSiteContent();
  return (
    <>
      <PageHero
        hero={c.pageHeroes.pricing}
        crumb="Pricing"
        loading={loading}
        actions={<>
          <Link href="/register" className="dx-btn dx-btn-accent">Open an account <ArrowRight size={18} className="dx-arrow" aria-hidden /></Link>
          <Link href="/contact" className="dx-btn dx-btn-outline-light">Ask for a quote</Link>
        </>}
      />
      <Pricing pricing={c.pricing} contactEmail={c.contact.email} />
      <Faq faq={c.faq} />
      <CtaBand cta={c.cta} contact={c.contact} />
    </>
  );
}
