import api from '@/lib/api';

export interface MasterWallet {
  unit_balance: number;
  low_balance_threshold: number;
  auto_assign_enabled: boolean;
  /** Top-ups above this (KES) always wait for review. null = no cap. */
  auto_assign_max_kes: string | null;
  is_low: boolean;
  allocated_units: number;
  pending_allocation_units: number;
  updated_at: string;
}

export interface PricingTier {
  /** The tier applies when a top-up buys at least this many SMS. */
  min_units: number;
  /** KES per SMS, as a decimal string. */
  price_per_sms: string;
}

export interface Pricing {
  source: 'default' | 'custom';
  tiers: PricingTier[];
}

export interface Balance {
  unit_balance: number;
  organisation?: string;
  pricing: Pricing;
}

export interface TopUp {
  id: string;
  organisation: string;
  organisation_name: string;
  amount_kes: string;
  units_to_add: number;
  price_per_sms: string | null;
  pricing_source: string;
  reference: string;
  payment_reference: string;
  status: 'pending' | 'confirmed' | 'failed';
  notes: string;
  created_at: string;
}

export interface TopUpResult extends TopUp {
  auto_assigned: boolean;
  detail?: string;
}

/**
 * What `amountKes` buys under `tiers`: the cheapest tier the amount reaches.
 * Mirrors backend billing/pricing.py quote(); the server's figure is final.
 */
export function quoteUnits(tiers: PricingTier[], amountKes: number) {
  const sorted = [...tiers].sort((a, b) => b.min_units - a.min_units);
  for (const t of sorted) {
    const units = Math.floor(amountKes / Number(t.price_per_sms) + 1e-9);
    if (units >= t.min_units && units > 0) return { units, tier: t };
  }
  return null;
}

export const billingService = {
  balance: () => api.get<Balance>('/billing/balance/'),
  requestTopUp: (amount_kes: number, payment_reference: string) =>
    api.post<TopUpResult>('/billing/topup/', { amount_kes, payment_reference }),
  history: () => api.get('/billing/topup/history/'),
  confirm: (id: string) => api.post(`/billing/topup/${id}/confirm/`),
  reject: (id: string, reason?: string) => api.post(`/billing/topup/${id}/reject/`, { reason }),

  // Pricing tiers
  pricing: () => api.get<Pricing>('/billing/pricing/'),
  defaultPricing: () => api.get<Pricing>('/billing/pricing/default/'),
  setDefaultPricing: (tiers: PricingTier[]) => api.put<Pricing>('/billing/pricing/default/', { tiers }),
  orgPricing: (orgId: string) => api.get<Pricing>(`/billing/pricing/organisations/${orgId}/`),
  setOrgPricing: (orgId: string, tiers: PricingTier[]) =>
    api.put<Pricing>(`/billing/pricing/organisations/${orgId}/`, { tiers }),
  resetOrgPricing: (orgId: string) => api.delete<Pricing>(`/billing/pricing/organisations/${orgId}/`),

  // Master credit wallet — super admin only
  masterWallet: () => api.get<MasterWallet>('/billing/master-wallet/'),
  updateMasterWallet: (
    data: Partial<Pick<MasterWallet, 'low_balance_threshold' | 'auto_assign_enabled' | 'auto_assign_max_kes'>>,
  ) => api.patch<MasterWallet>('/billing/master-wallet/', data),
  creditMasterWallet: (units: number, note?: string) =>
    api.post('/billing/master-wallet/credit/', { units, note }),
  masterWalletTransactions: () => api.get('/billing/master-wallet/transactions/'),
};
