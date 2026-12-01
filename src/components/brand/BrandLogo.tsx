import { Send } from 'lucide-react';

/**
 * The Dandia SMS wordmark (paper plane, spaced red DANDIA, "— SMS —").
 * On dark backgrounds the mark sits on a white tile so the red keeps its contrast.
 */
export default function BrandLogo({ onDark = false, compact = false }: { onDark?: boolean; compact?: boolean }) {
  const mark = (
    <span className="inline-flex flex-col items-center leading-none" aria-label="Dandia SMS">
      <Send className={compact ? 'w-5 h-5 text-brand mb-0.5' : 'w-7 h-7 text-brand mb-1'} strokeWidth={1.6} aria-hidden />
      <span className={`font-bold tracking-[0.18em] text-accent ${compact ? 'text-base' : 'text-[1.375rem]'}`}>DANDIA</span>
      <span className={`flex items-center gap-1 italic font-medium text-brand ${compact ? 'text-[8px] mt-0.5' : 'text-[10px] mt-1'}`}>
        <span className="w-4 h-px bg-accent" />SMS<span className="w-4 h-px bg-accent" />
      </span>
    </span>
  );
  if (!onDark) return mark;
  return <span className="inline-flex bg-white rounded-xl px-3 py-2">{mark}</span>;
}
