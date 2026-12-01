import type { Metadata } from 'next';
import ContactPage from '@/components/marketing/pages/ContactPage';

export const metadata: Metadata = {
  title: 'Contact us',
  description: 'Talk to the Dandia SMS team about bulk packages, sender IDs and getting started.',
};

export default function Page() {
  return <ContactPage />;
}
