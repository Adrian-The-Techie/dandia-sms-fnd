'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { fetchSmsContent, type SmsCmsContent } from '@/lib/cms';
import { FALLBACK, resolveContent, type SiteContent } from './content';

interface Ctx { content: SiteContent; loading: boolean }
const SiteContentContext = createContext<Ctx>({ content: FALLBACK, loading: false });

/**
 * Loads the CMS content once for the whole public site. It lives in the
 * (marketing) layout, so moving between pages does not refetch.
 */
export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [cms, setCms] = useState<SmsCmsContent | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    fetchSmsContent()
      .then(c => { if (alive) setCms(c); })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, []);

  return (
    <SiteContentContext.Provider value={{ content: resolveContent(cms), loading }}>
      {children}
    </SiteContentContext.Provider>
  );
}

export const useSiteContent = () => useContext(SiteContentContext);
