'use client';

import { useSiteContent } from '../SiteContentProvider';
import Hero from '../Hero';
import LogoMarquee from '../LogoMarquee';
import Services from '../Services';
import WhyUs from '../WhyUs';
import UseCases from '../UseCases';
import Steps from '../Steps';
import Pricing from '../Pricing';
import CtaBand from '../CtaBand';

/** Home — same section order as the reference home page. */
export default function HomePage() {
  const { content: c, loading } = useSiteContent();
  return (
    <>
      <Hero hero={c.hero} loading={loading} />
      <LogoMarquee trustedBy={c.trustedBy} />
      <Services services={c.services} />
      <WhyUs why={c.why} stats={c.hero.stats} />
      <UseCases useCases={c.useCases} />
      <Steps steps={c.steps} />
      <Pricing pricing={c.pricing} contactEmail={c.contact.email} teaser />
      <CtaBand cta={c.cta} contact={c.contact} />
    </>
  );
}
