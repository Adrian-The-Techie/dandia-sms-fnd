'use client';

import type { ReactNode } from 'react';
import { MotionConfig } from 'framer-motion';
import { SiteContentProvider, useSiteContent } from './SiteContentProvider';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';

function Frame({ children }: { children: ReactNode }) {
  const { content } = useSiteContent();
  return (
    <div className="min-h-screen flex flex-col bg-white font-sans text-ink">
      <SiteHeader content={content} />
      <main className="flex-grow">{children}</main>
      <SiteFooter content={content} />
    </div>
  );
}

export default function MarketingShell({ children }: { children: ReactNode }) {
  return (
    <SiteContentProvider>
      <MotionConfig reducedMotion="user">
        <Frame>{children}</Frame>
      </MotionConfig>
    </SiteContentProvider>
  );
}
