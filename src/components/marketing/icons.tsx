import {
  Send, MessageSquare, Users, ShieldCheck, Zap, Clock, ChartColumn, Code, Globe,
  Phone, Wallet, CalendarClock, IdCard, Bell, Upload, CircleCheck, type LucideIcon,
} from 'lucide-react';
import type { IconName } from '@/lib/cms';

/** Icons editors can choose in the CMS (the `Icon` enumeration on Service and Highlight). */
export const ICON_MAP: Record<IconName, LucideIcon> = {
  send: Send,
  message: MessageSquare,
  users: Users,
  shield: ShieldCheck,
  zap: Zap,
  clock: Clock,
  chart: ChartColumn,
  code: Code,
  globe: Globe,
  phone: Phone,
  wallet: Wallet,
  calendar: CalendarClock,
  'id-card': IdCard,
  bell: Bell,
  upload: Upload,
  check: CircleCheck,
};

export function Icon({ name, size = 22, className }: { name: IconName; size?: number; className?: string }) {
  const C = ICON_MAP[name] ?? Send;
  return <C size={size} strokeWidth={1.9} className={className} aria-hidden />;
}
