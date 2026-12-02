'use client';
import { Box, Button, IconButton, Table, TableBody, TableCell, TableHead, TableRow, TextField, Typography } from '@mui/material';
import { Plus, Trash2 } from 'lucide-react';
import type { PricingTier } from '@/lib/services/billing';

const fmtKes = (v: string | number) =>
  `KES ${Number(v).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}`;

/** "1 – 9,999 SMS" style label for tier `i` of a sorted list. */
function bandLabel(tiers: PricingTier[], i: number) {
  const from = Math.max(tiers[i].min_units, 1).toLocaleString();
  const next = tiers[i + 1];
  return next ? `${from} – ${(next.min_units - 1).toLocaleString()} SMS` : `${from}+ SMS`;
}

/** Read-only price list. */
export function PricingTable({ tiers, dense }: { tiers: PricingTier[]; dense?: boolean }) {
  const sorted = [...tiers].sort((a, b) => a.min_units - b.min_units);
  if (!sorted.length) {
    return <Typography variant="body2" sx={{ color: 'text.secondary' }}>No pricing set up yet.</Typography>;
  }
  return (
    <Table size={dense ? 'small' : 'medium'}>
      <TableHead>
        <TableRow>
          <TableCell>Volume per top-up</TableCell>
          <TableCell align="right">Price per SMS</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {sorted.map((t, i) => (
          <TableRow key={t.min_units}>
            <TableCell sx={{ fontSize: '0.8125rem' }}>{bandLabel(sorted, i)}</TableCell>
            <TableCell align="right" sx={{ fontWeight: 600, fontSize: '0.8125rem' }}>{fmtKes(t.price_per_sms)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

/** Editable rows while a tier set is being changed (numbers kept as strings). */
export interface TierDraft { min_units: string; price_per_sms: string }

export const toDraft = (tiers: PricingTier[]): TierDraft[] =>
  [...tiers].sort((a, b) => a.min_units - b.min_units)
    .map(t => ({ min_units: String(t.min_units), price_per_sms: String(Number(t.price_per_sms)) }));

export const fromDraft = (rows: TierDraft[]): PricingTier[] =>
  rows.map(r => ({ min_units: Number(r.min_units || 0), price_per_sms: r.price_per_sms }));

/** Client-side check that mirrors the server's rules, for instant feedback. */
export function draftProblem(rows: TierDraft[]): string | null {
  if (!rows.length) return 'Add at least one tier.';
  const tiers = fromDraft(rows).sort((a, b) => a.min_units - b.min_units);
  for (const t of tiers) {
    if (!(Number(t.price_per_sms) > 0)) return 'Every tier needs a price above 0.';
    if (t.min_units < 0 || !Number.isInteger(t.min_units)) return 'Volumes must be whole numbers.';
  }
  for (let i = 1; i < tiers.length; i++) {
    if (tiers[i].min_units === tiers[i - 1].min_units) return `Two tiers start at ${tiers[i].min_units.toLocaleString()} SMS.`;
    if (Number(tiers[i].price_per_sms) > Number(tiers[i - 1].price_per_sms)) {
      return 'A bigger volume cannot cost more per SMS than a smaller one.';
    }
  }
  return null;
}

export function PricingTiersEditor({ rows, onChange }: { rows: TierDraft[]; onChange: (rows: TierDraft[]) => void }) {
  const set = (i: number, key: keyof TierDraft, value: string) =>
    onChange(rows.map((r, j) => (j === i ? { ...r, [key]: value } : r)));
  const add = () => {
    const last = rows[rows.length - 1];
    const nextMin = last ? Number(last.min_units || 0) * 5 || 10000 : 0;
    onChange([...rows, { min_units: String(nextMin), price_per_sms: last?.price_per_sms ?? '' }]);
  };
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
        A tier applies when one top-up buys at least that many SMS. The cheapest tier the amount reaches is used.
      </Typography>
      {rows.map((r, i) => (
        <Box key={i} sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
          <TextField
            label="From (SMS)" type="number" size="small" value={r.min_units}
            onChange={e => set(i, 'min_units', e.target.value)}
            slotProps={{ htmlInput: { min: 0, step: 1 } }} sx={{ flex: 1 }}
          />
          <TextField
            label="KES per SMS" type="number" size="small" value={r.price_per_sms}
            onChange={e => set(i, 'price_per_sms', e.target.value)}
            slotProps={{ htmlInput: { min: 0.0001, step: 0.01 } }} sx={{ flex: 1 }}
          />
          <IconButton size="small" aria-label="Remove tier" onClick={() => onChange(rows.filter((_, j) => j !== i))} disabled={rows.length === 1}>
            <Trash2 size={14} />
          </IconButton>
        </Box>
      ))}
      <Button size="small" variant="text" startIcon={<Plus size={14} />} onClick={add} sx={{ alignSelf: 'flex-start' }}>
        Add tier
      </Button>
    </Box>
  );
}
