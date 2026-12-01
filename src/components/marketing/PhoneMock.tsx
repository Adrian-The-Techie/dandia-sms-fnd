import { BatteryFull, ChevronLeft, Signal, Wifi } from 'lucide-react';
import type { ReactNode } from 'react';

/** A stylised handset showing one sender's SMS thread. */
export default function PhoneMock({ sender, children, className = '' }: { sender: string; children: ReactNode; className?: string }) {
  return (
    <div className={`relative w-[17.5rem] sm:w-[19rem] rounded-[2.4rem] bg-ink p-2.5 shadow-[0_50px_80px_-30px_rgba(0,0,0,0.6)] ${className}`}>
      <div className="rounded-[2rem] bg-white overflow-hidden">
        <div className="flex items-center justify-between px-6 pt-3 pb-1 text-[11px] font-semibold text-ink">
          <span>9:41</span>
          <span className="flex items-center gap-1"><Signal size={12} /><Wifi size={12} /><BatteryFull size={14} /></span>
        </div>
        <div className="flex items-center gap-3 px-4 py-3 border-b border-line">
          <ChevronLeft size={18} className="text-brand" aria-hidden />
          <span className="size-9 rounded-full bg-brand text-white grid place-items-center text-xs font-bold">
            {sender.slice(0, 2)}
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold tracking-wide text-ink truncate">{sender}</p>
            <p className="text-[11px] text-muted">Text message</p>
          </div>
        </div>
        <div className="min-h-[19rem] bg-brand-50 px-3.5 py-5 flex flex-col gap-3">{children}</div>
      </div>
    </div>
  );
}

export function SmsBubble({ text, time = 'now', dim = false }: { text: string; time?: string; dim?: boolean }) {
  return (
    <div className={`max-w-[88%] rounded-2xl rounded-bl-sm bg-white border border-line px-3.5 py-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.06)] transition-opacity ${dim ? 'opacity-45' : ''}`}>
      <p className="text-[13.5px] leading-snug text-ink/90">{text}</p>
      <p className="mt-1 text-right text-[11px] text-muted">{time}</p>
    </div>
  );
}
