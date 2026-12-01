import type { Metadata } from 'next';
import AboutPage from '@/components/marketing/pages/AboutPage';

export const metadata: Metadata = {
  title: 'About us',
  description: 'Dandia SMS is a carrier-grade messaging platform for organisations that need reliable, high-volume communication.',
};

export default function Page() {
  return <AboutPage />;
}
