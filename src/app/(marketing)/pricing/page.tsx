import type { Metadata } from 'next';
import PricingPage from '@/components/marketing/pages/PricingPage';

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Simple, unit-based SMS pricing. Top up when you need to and pay only for what you send.',
};

export default function Page() {
  return <PricingPage />;
}
