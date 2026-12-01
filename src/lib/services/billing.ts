import api from '@/lib/api';

export interface MasterWallet {
  unit_balance: number;
  low_balance_threshold: number;
  auto_assign_enabled: boolean;
  is_low: boolean;
  allocated_units: number;
  pending_allocation_units: number;
  updated_at: string;
}

export const billingService = {
  balance: () => api.get('/billing/balance/'),
  requestTopUp: (amount_kes: number) => api.post('/billing/topup/', { amount_kes }),
  history: () => api.get('/billing/topup/history/'),
  confirm: (id: string) => api.post(`/billing/topup/${id}/confirm/`),
  reject: (id: string) => api.post(`/billing/topup/${id}/reject/`),

  // Master credit wallet — super admin only
  masterWallet: () => api.get('/billing/master-wallet/'),
  updateMasterWallet: (data: Partial<Pick<MasterWallet, 'low_balance_threshold' | 'auto_assign_enabled'>>) =>
    api.patch('/billing/master-wallet/', data),
  creditMasterWallet: (units: number, note?: string) =>
    api.post('/billing/master-wallet/credit/', { units, note }),
  masterWalletTransactions: () => api.get('/billing/master-wallet/transactions/'),
};
