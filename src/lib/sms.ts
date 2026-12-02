/**
 * How many SMS parts (units) a message costs. Mirrors backend
 * sms_app/segments.py — keep the two in step.
 *
 * GSM-7 text: 160 chars in one SMS, 153 per part when split.
 * Any other character (most emoji, curly quotes…) switches to UCS-2: 70 / 67.
 * GSM-7 extension characters (€ [ ] { } ^ ~ | \) count twice.
 */
const GSM7_BASIC = new Set(
  '@£$¥èéùìòÇ\nØø\rÅåΔ_ΦΓΛΩΠΨΣΘΞÆæßÉ !"#¤%&\'()*+,-./0123456789:;<=>?' +
  '¡ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÑÜ§¿abcdefghijklmnopqrstuvwxyzäöñüà',
);
const GSM7_EXTENDED = new Set('^{}\\[~]|€\f');

export interface SegmentInfo {
  segments: number;
  encoding: 'GSM-7' | 'Unicode';
  /** Characters as the network counts them. */
  length: number;
  perPart: number;
}

export function countSegments(text: string): SegmentInfo {
  const chars = Array.from(text);
  const gsm = chars.every(c => GSM7_BASIC.has(c) || GSM7_EXTENDED.has(c));
  // JS string length is already UTF-16 code units, which is what UCS-2 bills.
  const length = gsm ? chars.reduce((n, c) => n + (GSM7_EXTENDED.has(c) ? 2 : 1), 0) : text.length;
  const [single, multi] = gsm ? [160, 153] : [70, 67];
  const segments = length <= single ? 1 : Math.ceil(length / multi);
  return { segments, encoding: gsm ? 'GSM-7' : 'Unicode', length, perPart: segments === 1 ? single : multi };
}
