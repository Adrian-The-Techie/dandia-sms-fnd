import { isAxiosError } from 'axios';

/** First readable message from a DRF error response, else `fallback`. */
export function apiError(err: unknown, fallback: string): string {
  if (!isAxiosError(err)) return fallback;
  const first = (value: unknown): string | null => {
    if (typeof value === 'string') return value;
    if (Array.isArray(value)) {
      for (const v of value) { const m = first(v); if (m) return m; }
      return null;
    }
    if (value && typeof value === 'object') {
      const obj = value as Record<string, unknown>;
      if ('detail' in obj) return first(obj.detail);
      for (const v of Object.values(obj)) { const m = first(v); if (m) return m; }
    }
    return null;
  };
  return first(err.response?.data) ?? fallback;
}
