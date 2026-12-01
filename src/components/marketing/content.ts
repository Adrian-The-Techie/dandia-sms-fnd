import { mediaUrl, pick, type CmsPageHero, type IconName, type SmsCmsContent } from '@/lib/cms';

/**
 * Built-in copy for the landing page, and the merge of CMS content over it.
 *
 * Fallbacks only describe what the portal actually does (sender IDs, bulk
 * sends with CSV import, scheduled campaigns, unit top-ups, team invites).
 * Client logos and prices have no fallback: they must come from the CMS,
 * and their sections are simplified or hidden until they do.
 */

export interface Stat { value: string; label: string }
export interface ServiceItem {
  key: string; slug: string; title: string; description: string; icon: IconName;
  badge?: string; tag?: string; featured: boolean; image?: string;
}
export interface Highlight { key: string; icon: IconName; title: string; description: string }
export interface UseCase { key: string; label: string; description: string; sender: string; message: string }
export interface Step { key: string; title: string; description: string }
export interface PriceTier { min: number; price: number }
export interface Faq { key: string; question: string; answer: string }
export interface ClientLogo { key: string; name: string; logo?: string }
export interface PageHeroContent { eyebrow: string; title: string; highlight?: string; subtitle: string; image?: string }
export type PageKey = 'about' | 'services' | 'pricing' | 'contact';

export interface SiteContent {
  contact: { email: string; phone?: string; whatsapp?: string; address: string };
  hero: {
    eyebrow: string; title: string; highlight?: string; subtitle: string; image?: string;
    primaryCta: { label: string; href: string }; secondaryCta: { label: string; href: string };
    stats: Stat[];
  };
  pageHeroes: Record<PageKey, PageHeroContent>;
  about: {
    storyEyebrow: string; storyTitle: string; storyHighlight?: string; storyBody: string[]; storyImage?: string;
    focusAreas: string[]; mission: string; vision: string; tileImage?: string;
  };
  trustedBy: { title: string; clients: ClientLogo[] };
  services: { eyebrow: string; title: string; subtitle: string; items: ServiceItem[] };
  why: { eyebrow: string; title: string; subtitle: string; image?: string; items: Highlight[] };
  useCases: { eyebrow: string; title: string; subtitle: string; items: UseCase[] };
  steps: { eyebrow: string; title: string; items: Step[] };
  pricing: { eyebrow: string; title: string; subtitle: string; currency: string; tiers: PriceTier[]; note?: string };
  faq: { title: string; items: Faq[] };
  cta: { title: string; points: string[] };
  footerTagline: string;
}

export const FALLBACK: SiteContent = {
  contact: { email: 'dandiaholdingsltd@gmail.com', address: 'Nairobi, Kenya' },
  hero: {
    eyebrow: 'Bulk SMS · Campaigns · Sender IDs',
    title: 'Bulk SMS that reaches every customer, instantly',
    highlight: 'every customer',
    subtitle:
      'Send bulk SMS from your own sender ID, schedule campaigns and track every delivery — all from one simple portal, backed by direct carrier connections.',
    primaryCta: { label: 'Open an account', href: '/register' },
    secondaryCta: { label: 'Sign in', href: '/login' },
    stats: [
      { value: '99%+', label: 'Messages delivered' },
      { value: 'Seconds', label: 'From send to handset' },
      { value: '24/7', label: 'Self-serve portal' },
    ],
  },
  pageHeroes: {
    about: {
      eyebrow: 'About Dandia SMS',
      title: 'Helping organisations reach every customer',
      highlight: 'every customer',
      subtitle: 'Dandia SMS is a carrier-grade messaging platform for businesses that need reliable, high-volume communication — built and supported in Nairobi by Dandia Holdings.',
    },
    services: {
      eyebrow: 'Our services',
      title: 'Everything you need to message your customers',
      highlight: 'your customers',
      subtitle: 'Send one message or a hundred thousand, schedule campaigns and manage sender IDs and your team — all from one portal.',
    },
    pricing: {
      eyebrow: 'Pricing',
      title: 'Simple, transparent pricing',
      highlight: 'transparent',
      subtitle: 'Buy SMS units for your organisation and pay only for what you send.',
    },
    contact: {
      eyebrow: 'Contact us',
      title: "We're here to help",
      highlight: 'help',
      subtitle: 'Questions about bulk packages, sender IDs or getting started? Send us a message and our team will get back to you.',
    },
  },
  about: {
    storyEyebrow: 'Who we are',
    storyTitle: 'Instantly reach your customers with the power of SMS',
    storyHighlight: 'the power of SMS',
    storyBody: [
      'Dandia SMS is a carrier-grade messaging platform designed for businesses that require reliable, high-volume communication. We provide the infrastructure needed to reach thousands of customers instantly.',
      'Our mission is to empower organisations with the tools they need to scale their outreach effortlessly, connect with their audience seamlessly and stay ahead through direct, personalised communication.',
    ],
    focusAreas: ['Customer care', 'Order & delivery updates', 'One-time passcodes', 'Promotions', 'Reminders'],
    mission: 'To give every organisation a simple, reliable way to reach its customers.',
    vision: 'A Kenya where any business, big or small, can talk to its customers instantly.',
  },
  trustedBy: { title: 'Trusted by businesses across Kenya', clients: [] },
  services: {
    eyebrow: 'What we offer',
    title: 'Everything your team needs to reach customers by SMS',
    subtitle: 'One portal for one-off messages, bulk sends and scheduled campaigns — with the controls a growing organisation needs.',
    items: [
      { key: 'bulk', slug: 'bulk-sms', icon: 'send', title: 'Bulk SMS', badge: 'Most popular', featured: true,
        description: 'Reach thousands of recipients in one go. Paste numbers or import a CSV, write your message once and send it from your own sender ID.' },
      { key: 'campaigns', slug: 'scheduled-campaigns', icon: 'calendar', title: 'Scheduled campaigns', tag: 'Plan ahead', featured: false,
        description: 'Set up campaigns in advance and schedule them to the exact minute, or launch immediately.' },
      { key: 'sender', slug: 'sender-ids', icon: 'id-card', title: 'Sender IDs', tag: 'Your brand', featured: false,
        description: 'Register the name your customers see — up to 11 characters — and send only from approved identities.' },
      { key: 'reports', slug: 'delivery-reports', icon: 'chart', title: 'Delivery reports', tag: 'Real-time', featured: false,
        description: 'Follow every message from sent to delivered, with a full history of what went out and when.' },
      { key: 'team', slug: 'team-accounts', icon: 'users', title: 'Team accounts', featured: false,
        description: 'Invite colleagues to your organisation and control who can send, top up and manage users.' },
      { key: 'billing', slug: 'unit-billing', icon: 'wallet', title: 'Unit-based billing', featured: false,
        description: 'Top up SMS units and pay only for what you send. Your balance is always visible in the portal.' },
    ],
  },
  why: {
    eyebrow: 'Why Dandia SMS',
    title: 'Faster, more reliable messaging for your business',
    subtitle:
      'Dandia SMS is a carrier-grade platform for organisations that need dependable, high-volume communication — without the complexity.',
    items: [
      { key: 'reliable', icon: 'zap', title: 'Carrier-grade delivery',
        description: 'Direct carrier connections deliver over 99% of messages within seconds.' },
      { key: 'simple', icon: 'check', title: 'Live in minutes',
        description: 'Create an account, register a sender ID and send your first message the same day.' },
      { key: 'cost', icon: 'wallet', title: 'Pay as you send',
        description: 'Simple, transparent unit pricing. Top up when you need to — there is nothing to install.' },
    ],
  },
  useCases: {
    eyebrow: 'Use cases',
    title: 'Built for every message',
    subtitle: 'From one-time passcodes to weekend promotions, send the messages your customers actually read.',
    items: [
      { key: 'notify', label: 'Notifications', sender: 'MYSHOP',
        description: 'Order updates, delivery alerts and account changes, sent the moment they happen.',
        message: 'Hi Jane, your order #4821 has been dispatched and will arrive today. Thank you for shopping with us!' },
      { key: 'otp', label: 'One-time passcodes', sender: 'MYBANK',
        description: 'Verify sign-ins and payments with codes that arrive in seconds.',
        message: 'Your verification code is 482913. It expires in 5 minutes. Do not share this code with anyone.' },
      { key: 'promo', label: 'Promotions', sender: 'MYSTORE',
        description: 'Announce offers to your whole customer list — or schedule them for the perfect moment.',
        message: 'Weekend offer! Get 20% off everything this Saturday & Sunday. Show this SMS at the till.' },
      { key: 'remind', label: 'Reminders', sender: 'MYCLINIC',
        description: 'Cut no-shows and late payments with timely, scheduled reminders.',
        message: 'Reminder: your appointment is tomorrow at 10:00 AM. Please call us if you need to reschedule.' },
    ],
  },
  steps: {
    eyebrow: 'How it works',
    title: 'Live in three simple steps',
    items: [
      { key: '1', title: 'Create your account', description: 'Sign up and set up your organisation in a couple of minutes.' },
      { key: '2', title: 'Register your sender ID', description: 'Submit the name your customers will see. Once it is approved you can start sending from it.' },
      { key: '3', title: 'Top up and send', description: 'Buy SMS units, then send one message, upload a list or schedule a campaign.' },
    ],
  },
  pricing: {
    eyebrow: 'Bulk SMS',
    title: 'Pay only for what you send',
    subtitle: 'Top up SMS units when you need to. Every message you send is deducted from your balance.',
    currency: 'KES',
    tiers: [],
  },
  faq: {
    title: 'Frequently asked questions',
    items: [
      { key: 'sender', question: 'What is a sender ID?',
        answer: 'It is the name your messages come from, such as MYBRAND, instead of a phone number. Register one of up to 11 letters or numbers from the Sender IDs page; you can send from it once it is approved.' },
      { key: 'bulk', question: 'How do I send to many people at once?',
        answer: 'Use Bulk SMS in the portal. Paste the numbers one per line or import a CSV file, write your message and send — or turn it into a scheduled campaign.' },
      { key: 'schedule', question: 'Can I schedule messages?',
        answer: 'Yes. Create a campaign and pick the date and time it should go out. Leave the schedule empty to send immediately.' },
      { key: 'billing', question: 'How does billing work?',
        answer: 'Your organisation holds a balance of SMS units. Request a top-up from the portal; each message you send is deducted from that balance.' },
      { key: 'team', question: 'Can my team share one account?',
        answer: 'Yes. Organisation admins can invite colleagues, who sign in with their own details and share the organisation’s sender IDs and balance.' },
    ],
  },
  cta: {
    title: "Let's get started!",
    points: ['Set up in minutes', 'Your own sender ID', 'Pay only for what you send'],
  },
  footerTagline: 'Reliable bulk SMS for organisations that need to reach their customers — fast, simply and at scale.',
};

const ICONS: IconName[] = ['send','message','users','shield','zap','clock','chart','code','globe','phone','wallet','calendar','id-card','bell','upload','check'];
const icon = (v: string | null | undefined, fallback: IconName): IconName =>
  v && (ICONS as string[]).includes(v) ? (v as IconName) : fallback;

const lines = (t: string) => t.split('\n').map(s => s.trim()).filter(Boolean);
const paragraphs = (t: string) => t.split(/\n\s*\n/).map(s => s.trim()).filter(Boolean);

/** A CMS title replaces the built-in one; the built-in highlight only goes with the built-in title. */
function pageHero(h: CmsPageHero | null | undefined, f: PageHeroContent): PageHeroContent {
  return {
    eyebrow: pick(h?.Eyebrow, f.eyebrow),
    title: pick(h?.Title, f.title),
    highlight: h?.Title ? h.Highlight ?? undefined : f.highlight,
    subtitle: pick(h?.Subtitle, f.subtitle),
    image: mediaUrl(h?.Image),
  };
}

export function resolveContent(cms: SmsCmsContent | null): SiteContent {
  if (!cms) return FALLBACK;
  const { hero, services, page: p } = cms;
  const F = FALLBACK;

  // A CMS hero title replaces the built-in one; only keep the built-in highlight with the built-in title.
  const heroTitle = pick(hero?.Title, F.hero.title);
  const heroHighlight = hero?.Title ? hero.Highlight ?? undefined : F.hero.highlight;

  const serviceItems: ServiceItem[] = services.length
    ? services.map((s, i) => ({
        key: String(s.id),
        slug: s.Slug || `service-${s.id}`,
        title: s.Name,
        description: s.Description ?? '',
        icon: icon(s.Icon, 'send'),
        badge: s.Badge ?? undefined,
        tag: s.Category ?? undefined,
        featured: Boolean(s.Featured) || (i === 0 && !services.some(x => x.Featured)),
        image: mediaUrl(s.Image),
      }))
    : F.services.items;

  return {
    contact: {
      email: pick(p?.ContactEmail, F.contact.email),
      phone: p?.ContactPhone || undefined,
      whatsapp: p?.WhatsAppNumber || undefined,
      address: pick(p?.Address, F.contact.address),
    },
    hero: {
      eyebrow: pick(hero?.Eyebrow, F.hero.eyebrow),
      title: heroTitle,
      highlight: heroHighlight,
      subtitle: pick(hero?.Subtitle, F.hero.subtitle),
      image: mediaUrl(hero?.BackgroundImage),
      primaryCta: {
        label: pick(hero?.PrimaryCtaLabel, F.hero.primaryCta.label),
        href: pick(hero?.PrimaryCtaUrl, F.hero.primaryCta.href),
      },
      secondaryCta: {
        label: pick(hero?.SecondaryCtaLabel, F.hero.secondaryCta.label),
        href: pick(hero?.SecondaryCtaUrl, F.hero.secondaryCta.href),
      },
      stats: hero?.Stats?.length ? hero.Stats.map(s => ({ value: s.Value, label: s.Label })) : F.hero.stats,
    },
    pageHeroes: {
      about: pageHero(p?.AboutHero, F.pageHeroes.about),
      services: pageHero(p?.ServicesHero, F.pageHeroes.services),
      pricing: pageHero(p?.PricingHero, F.pageHeroes.pricing),
      contact: pageHero(p?.ContactHero, F.pageHeroes.contact),
    },
    about: {
      storyEyebrow: pick(p?.About?.StoryEyebrow, F.about.storyEyebrow),
      storyTitle: pick(p?.About?.StoryTitle, F.about.storyTitle),
      storyHighlight: p?.About?.StoryTitle ? p.About.StoryHighlight ?? undefined : F.about.storyHighlight,
      storyBody: p?.About?.StoryBody ? paragraphs(p.About.StoryBody) : F.about.storyBody,
      storyImage: mediaUrl(p?.About?.StoryImage),
      focusAreas: p?.About?.FocusAreas ? lines(p.About.FocusAreas) : F.about.focusAreas,
      mission: pick(p?.About?.Mission, F.about.mission),
      vision: pick(p?.About?.Vision, F.about.vision),
      tileImage: mediaUrl(p?.About?.TileImage),
    },
    trustedBy: {
      title: pick(p?.TrustedByTitle, F.trustedBy.title),
      clients: (p?.ClientLogos ?? []).map(c => ({ key: String(c.id), name: c.Name, logo: mediaUrl(c.Logo) })),
    },
    services: {
      eyebrow: pick(p?.ServicesEyebrow, F.services.eyebrow),
      title: pick(p?.ServicesTitle, F.services.title),
      subtitle: pick(p?.ServicesSubtitle, F.services.subtitle),
      items: serviceItems,
    },
    why: {
      eyebrow: pick(p?.WhyEyebrow, F.why.eyebrow),
      title: pick(p?.WhyTitle, F.why.title),
      subtitle: pick(p?.WhySubtitle, F.why.subtitle),
      image: mediaUrl(p?.WhyImage),
      items: p?.WhyItems?.length
        ? p.WhyItems.map(w => ({ key: String(w.id), icon: icon(w.Icon, 'check'), title: w.Title, description: w.Description ?? '' }))
        : F.why.items,
    },
    useCases: {
      eyebrow: pick(p?.UseCasesEyebrow, F.useCases.eyebrow),
      title: pick(p?.UseCasesTitle, F.useCases.title),
      subtitle: pick(p?.UseCasesSubtitle, F.useCases.subtitle),
      items: p?.UseCases?.length
        ? p.UseCases.map(u => ({ key: String(u.id), label: u.Label, description: u.Description ?? '', sender: u.Sender || 'DANDIA', message: u.Message }))
        : F.useCases.items,
    },
    steps: {
      eyebrow: pick(p?.StepsEyebrow, F.steps.eyebrow),
      title: pick(p?.StepsTitle, F.steps.title),
      items: p?.Steps?.length
        ? p.Steps.map(s => ({ key: String(s.id), title: s.Title, description: s.Description ?? '' }))
        : F.steps.items,
    },
    pricing: {
      eyebrow: pick(p?.PricingEyebrow, F.pricing.eyebrow),
      title: pick(p?.PricingTitle, F.pricing.title),
      subtitle: pick(p?.PricingSubtitle, F.pricing.subtitle),
      currency: pick(p?.PricingCurrency, F.pricing.currency),
      tiers: (p?.PriceTiers ?? [])
        .map(t => ({ min: Number(t.MinVolume), price: Number(t.PricePerSms) }))
        .filter(t => Number.isFinite(t.min) && Number.isFinite(t.price))
        .sort((a, b) => a.min - b.min),
      note: p?.PricingNote || undefined,
    },
    faq: {
      title: pick(p?.FaqTitle, F.faq.title),
      items: p?.Faqs?.length
        ? p.Faqs.map(f => ({ key: String(f.id), question: f.Question, answer: f.Answer }))
        : F.faq.items,
    },
    cta: {
      title: pick(p?.CtaTitle, F.cta.title),
      points: p?.CtaPoints ? lines(p.CtaPoints) : F.cta.points,
    },
    footerTagline: pick(p?.FooterTagline, F.footerTagline),
  };
}
