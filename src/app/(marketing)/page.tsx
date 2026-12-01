import type { Metadata } from 'next';
import HomePage from '@/components/marketing/pages/HomePage';

export const metadata: Metadata = {
  description: 'Send bulk SMS from your own sender ID, schedule campaigns and track every delivery with Dandia SMS.',
};

export default function Page() {
  return <HomePage />;
}
