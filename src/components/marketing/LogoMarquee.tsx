import type { SiteContent } from './content';

/** "Trusted by" strip. Rendered only when clients are entered in the CMS — no placeholder brands. */
export default function LogoMarquee({ trustedBy }: { trustedBy: SiteContent['trustedBy'] }) {
  const { clients } = trustedBy;
  if (!clients.length) return null;
  // The list is doubled so the -50% translate loops seamlessly.
  const loop = [...clients, ...clients];

  return (
    <section className="bg-white border-b border-line">
      <div className="dx-container pt-12 pb-4">
        <p className="text-center text-sm font-medium text-muted">{trustedBy.title}</p>
      </div>
      <div className="group overflow-hidden pb-12 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <ul className="flex w-max items-center animate-marquee group-hover:[animation-play-state:paused]">
          {loop.map((c, i) => (
            <li key={`${c.key}-${i}`} className="flex items-center shrink-0" aria-hidden={i >= clients.length || undefined}>
              {c.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={c.logo} alt={c.name} className="mx-8 h-9 lg:h-10 w-auto object-contain grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition" />
              ) : (
                <span className="px-8 text-2xl lg:text-[1.75rem] font-bold tracking-tight text-muted/70 hover:text-brand transition-colors whitespace-nowrap">
                  {c.name}
                </span>
              )}
              <span className="size-2 rotate-45 bg-accent" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
