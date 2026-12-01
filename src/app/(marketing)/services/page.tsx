import type { Metadata } from 'next';
import ServicesPage from '@/components/marketing/pages/ServicesPage';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Bulk SMS, scheduled campaigns, sender IDs, delivery reports and team accounts — all in one portal.',
};

export default function Page() {
  return <ServicesPage />;
}
