import type { ReactNode } from 'react';
import MarketingShell from '@/components/marketing/MarketingShell';

/** Public website: shared header, footer and CMS content for every page in this group. */
export default function MarketingLayout({ children }: { children: ReactNode }) {
  return <MarketingShell>{children}</MarketingShell>;
}
