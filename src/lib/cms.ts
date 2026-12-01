/**
 * Strapi content for the public SMS site.
 *
 * Three sources, fetched in parallel from the browser:
 *   - Hero Section   (collection, Platform = SMS)  → hero
 *   - Service        (collection, Platform = SMS)  → services grid
 *   - SMS Site       (single type)                 → every other section, on every page
 *
 * Every field is optional: the page merges what the CMS returns over the
 * built-in copy in `components/marketing/content.ts`, so an empty or
 * unreachable CMS still renders a complete page.
 */

export const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';

export type IconName =
  | 'send' | 'message' | 'users' | 'shield' | 'zap' | 'clock' | 'chart' | 'code'
  | 'globe' | 'phone' | 'wallet' | 'calendar' | 'id-card' | 'bell' | 'upload' | 'check';

export interface CmsMedia { url: string; alternativeText?: string | null }
export interface CmsStat { Value: string; Label: string }

export interface CmsHero {
  Title?: string;
  Subtitle?: string;
  BackgroundImage?: CmsMedia | null;
  Eyebrow?: string | null;
  Highlight?: string | null;
  PrimaryCtaLabel?: string | null;
  PrimaryCtaUrl?: string | null;
  SecondaryCtaLabel?: string | null;
  SecondaryCtaUrl?: string | null;
  Stats?: CmsStat[];
}

export interface CmsService {
  id: number;
  Name: string;
  Slug?: string;
  Category?: string | null;
  Price?: string | null;
  Description?: string | null;
  Image?: CmsMedia | null;
  Icon?: IconName | null;
  Badge?: string | null;
  Featured?: boolean | null;
  Order?: number | null;
}

export interface CmsPageHero {
  Eyebrow?: string | null;
  Title?: string | null;
  Highlight?: string | null;
  Subtitle?: string | null;
  Image?: CmsMedia | null;
}

export interface CmsAbout {
  StoryEyebrow?: string | null;
  StoryTitle?: string | null;
  StoryHighlight?: string | null;
  StoryBody?: string | null;
  StoryImage?: CmsMedia | null;
  FocusAreas?: string | null;
  Mission?: string | null;
  Vision?: string | null;
  TileImage?: CmsMedia | null;
}

export interface CmsSite {
  ContactEmail?: string | null;
  ContactPhone?: string | null;
  WhatsAppNumber?: string | null;
  Address?: string | null;
  AboutHero?: CmsPageHero | null;
  ServicesHero?: CmsPageHero | null;
  PricingHero?: CmsPageHero | null;
  ContactHero?: CmsPageHero | null;
  About?: CmsAbout | null;
  TrustedByTitle?: string | null;
  ClientLogos?: { id: number; Name: string; Logo?: CmsMedia | null }[];
  ServicesEyebrow?: string | null;
  ServicesTitle?: string | null;
  ServicesSubtitle?: string | null;
  WhyEyebrow?: string | null;
  WhyTitle?: string | null;
  WhySubtitle?: string | null;
  WhyImage?: CmsMedia | null;
  WhyItems?: { id: number; Icon?: IconName | null; Title: string; Description?: string | null }[];
  UseCasesEyebrow?: string | null;
  UseCasesTitle?: string | null;
  UseCasesSubtitle?: string | null;
  UseCases?: { id: number; Label: string; Description?: string | null; Sender?: string | null; Message: string }[];
  StepsEyebrow?: string | null;
  StepsTitle?: string | null;
  Steps?: { id: number; Title: string; Description?: string | null }[];
  PricingEyebrow?: string | null;
  PricingTitle?: string | null;
  PricingSubtitle?: string | null;
  PricingCurrency?: string | null;
  PriceTiers?: { id: number; MinVolume: number; PricePerSms: number | string }[];
  PricingNote?: string | null;
  FaqTitle?: string | null;
  Faqs?: { id: number; Question: string; Answer: string }[];
  CtaTitle?: string | null;
  CtaPoints?: string | null;
  FooterTagline?: string | null;
}

export interface SmsCmsContent {
  hero: CmsHero | null;
  services: CmsService[];
  page: CmsSite | null;
}

/** Strapi returns absolute URLs for S3 (presigned) and relative ones for local uploads. */
export function mediaUrl(media?: CmsMedia | null): string | undefined {
  const url = media?.url;
  if (!url) return undefined;
  return /^https?:\/\//.test(url) ? url : `${STRAPI_URL}${url}`;
}

/** Empty strings and empty arrays count as "not set" so the built-in copy shows instead. */
export function pick<T>(value: T | null | undefined, fallback: T): T {
  if (value === null || value === undefined) return fallback;
  if (typeof value === 'string' && value.trim() === '') return fallback;
  if (Array.isArray(value) && value.length === 0) return fallback;
  return value;
}

async function getJson<T>(path: string): Promise<T | null> {
  const res = await fetch(`${STRAPI_URL}${path}`);
  if (!res.ok) return null; // a single type with no entry yet returns 404
  const json = await res.json();
  return (json?.data ?? null) as T | null;
}

// Strapi 5 only populates one level with `populate=*`; media inside components needs to be named.
const SITE_QUERY = [
  'populate[ClientLogos][populate][0]=Logo',
  'populate[WhyImage]=true',
  'populate[WhyItems]=true',
  'populate[UseCases]=true',
  'populate[Steps]=true',
  'populate[PriceTiers]=true',
  'populate[Faqs]=true',
  'populate[AboutHero][populate][0]=Image',
  'populate[ServicesHero][populate][0]=Image',
  'populate[PricingHero][populate][0]=Image',
  'populate[ContactHero][populate][0]=Image',
  'populate[About][populate][0]=StoryImage',
  'populate[About][populate][1]=TileImage',
].join('&');

export async function fetchSmsContent(): Promise<SmsCmsContent> {
  const [hero, services, page] = await Promise.allSettled([
    getJson<CmsHero[]>('/api/hero-sections?filters[Platform][$eq]=SMS&populate=*&pagination[limit]=1'),
    getJson<CmsService[]>('/api/services?filters[Platform][$eq]=SMS&populate=*&sort[0]=Order:asc&sort[1]=id:asc&pagination[limit]=24'),
    getJson<CmsSite>(`/api/sms-site?${SITE_QUERY}`),
  ]);

  for (const r of [hero, services, page]) {
    if (r.status === 'rejected') console.error('Failed to load CMS content:', r.reason);
  }

  return {
    hero: hero.status === 'fulfilled' ? hero.value?.[0] ?? null : null,
    services: services.status === 'fulfilled' ? services.value ?? [] : [],
    page: page.status === 'fulfilled' ? page.value : null,
  };
}
