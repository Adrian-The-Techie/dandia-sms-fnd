'use client';
import { useCallback, useEffect, useState } from 'react';
import {
  Box, Paper, Grid, Typography, TextField, Button,
  Alert, CircularProgress, Table, TableHead, TableRow,
  TableCell, TableBody, Divider, Dialog, DialogTitle,
  DialogContent, DialogActions, IconButton, Tooltip, Chip,
  FormControlLabel, Switch
} from '@mui/material';
import { CreditCard, Zap, RefreshCw, Check, X, Wallet, AlertTriangle, PlusCircle, Settings } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import PageHeader from '@/components/ui/PageHeader';
import StatusBadge from '@/components/ui/StatusBadge';
import { PricingTable } from '@/components/billing/PricingTiers';
import {
  billingService, quoteUnits, type Balance, type MasterWallet, type TopUp,
} from '@/lib/services/billing';
import { apiError } from '@/lib/errors';
import { rows } from '@/lib/types';

const fmtPrice = (v: string | number) =>
  `KES ${Number(v).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}`;

export default function TopUpPage() {
  const { isSuperAdmin } = useAuth();
  const [balance, setBalance] = useState<Balance | null>(null);
  const [history, setHistory] = useState<TopUp[]>([]);
  const [wallet, setWallet] = useState<MasterWallet | null>(null);
  const [amount, setAmount] = useState('');
  const [paymentRef, setPaymentRef] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [actionLoading, setActionLoading] = useState('');
  const [actionError, setActionError] = useState('');
  const [confirmItem, setConfirmItem] = useState<TopUp | null>(null);
  const [confirmAction, setConfirmAction] = useState<'confirm' | 'reject' | null>(null);
  const [rejectReason, setRejectReason] = useState('');
  const [walletDialog, setWalletDialog] = useState(false);
  const [walletUnits, setWalletUnits] = useState('');
  const [walletNote, setWalletNote] = useState('');
  const [walletError, setWalletError] = useState('');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settings, setSettings] = useState({ auto_assign_enabled: true, auto_assign_max_kes: '', low_balance_threshold: '' });
  const [settingsError, setSettingsError] = useState('');

  const fetchAll = useCallback(() =>
    Promise.all([
      billingService.balance().then(r => setBalance(r.data)).catch(() => {}),
      billingService.history().then(r => setHistory(rows<TopUp>(r.data))).catch(() => {}),
      isSuperAdmin
        ? billingService.masterWallet().then(r => setWallet(r.data)).catch(() => {})
        : Promise.resolve(),
    ]).finally(() => setLoading(false)), [isSuperAdmin]);
  useEffect(() => { fetchAll(); }, [fetchAll]);
  const load = () => { setLoading(true); fetchAll(); };

  const handleRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true); setError(''); setSuccess('');
    try {
      const { data } = await billingService.requestTopUp(Number(amount), paymentRef.trim());
      setSuccess(
        data.detail ??
        (data.auto_assigned
          ? `${data.units_to_add.toLocaleString()} units have been added to your balance.`
          : 'Top-up request submitted. Your administrator will confirm it shortly.')
      );
      setAmount(''); setPaymentRef('');
      load();
    } catch (err) {
      setError(apiError(err, 'Failed to submit request.'));
    } finally {
      setSubmitting(false);
    }
  };

  const closeAction = () => { setConfirmItem(null); setConfirmAction(null); setActionError(''); setRejectReason(''); };

  const handleAction = async () => {
    if (!confirmItem || !confirmAction) return;
    setActionLoading(confirmItem.id); setActionError('');
    try {
      if (confirmAction === 'confirm') await billingService.confirm(confirmItem.id);
      else await billingService.reject(confirmItem.id, rejectReason || undefined);
      closeAction();
      load();
    } catch (err) {
      // A 409 means the master wallet cannot fund this top-up.
      setActionError(apiError(err, 'Action failed. Please try again.'));
    } finally {
      setActionLoading('');
    }
  };

  const handleCreditWallet = async (e: React.FormEvent) => {
    e.preventDefault();
    setWalletError('');
    try {
      await billingService.creditMasterWallet(Number(walletUnits), walletNote || undefined);
      setWalletDialog(false); setWalletUnits(''); setWalletNote('');
      load();
    } catch (err) {
      setWalletError(apiError(err, 'Failed to credit the master wallet.'));
    }
  };

  const openSettings = () => {
    if (!wallet) return;
    setSettings({
      auto_assign_enabled: wallet.auto_assign_enabled,
      auto_assign_max_kes: wallet.auto_assign_max_kes ? String(Number(wallet.auto_assign_max_kes)) : '',
      low_balance_threshold: String(wallet.low_balance_threshold),
    });
    setSettingsError('');
    setSettingsOpen(true);
  };

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSettingsError('');
    try {
      await billingService.updateMasterWallet({
        auto_assign_enabled: settings.auto_assign_enabled,
        auto_assign_max_kes: settings.auto_assign_max_kes === '' ? null : settings.auto_assign_max_kes,
        low_balance_threshold: Number(settings.low_balance_threshold || 0),
      });
      setSettingsOpen(false);
      load();
    } catch (err) {
      setSettingsError(apiError(err, 'Could not save the settings.'));
    }
  };

  const tiers = balance?.pricing.tiers ?? [];
  const quote = amount && Number(amount) > 0 ? quoteUnits(tiers, Number(amount)) : null;
  const lowestTier = [...tiers].sort((a, b) => a.min_units - b.min_units)[0];
  const belowMinimum = !!amount && Number(amount) > 0 && tiers.length > 0 && !quote;
  const capKes = wallet?.auto_assign_max_kes ? Number(wallet.auto_assign_max_kes) : null;

  return (
    <Box>
      <PageHeader title="Top Up Units" subtitle="Add SMS units to your organisation's balance." />

      <Grid container spacing={3}>
        {/* Balance & Request */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {/* Balance tile */}
            {!isSuperAdmin && (
              <Paper sx={{ p: 3 }}>
                <Typography variant="subtitle2" sx={{ mb: 2 }}>Current Balance</Typography>
                {loading ? <CircularProgress size={20} /> : (
                  <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
                    <Typography sx={{ fontSize: '2.25rem', fontWeight: 800, color: 'text.primary', lineHeight: 1 }}>
                      {(balance?.unit_balance ?? 0).toLocaleString()}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>units</Typography>
                  </Box>
                )}
                <Typography variant="caption" sx={{ color: 'text.secondary', mt: 1, display: 'block' }}>
                  1 unit = one SMS part: up to 160 characters, or 70 if the message uses emoji or other special characters.
                </Typography>
              </Paper>
            )}

            {/* Master credit wallet — the pool every top-up is funded from */}
            {isSuperAdmin && wallet && (
              <Paper sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Wallet size={15} />
                    <Typography variant="subtitle2">Master Credit Wallet</Typography>
                  </Box>
                  <Box>
                    <Tooltip title="Assignment settings">
                      <IconButton size="small" onClick={openSettings}><Settings size={15} /></IconButton>
                    </Tooltip>
                    <Tooltip title="Add credits">
                      <IconButton size="small" onClick={() => setWalletDialog(true)}><PlusCircle size={15} /></IconButton>
                    </Tooltip>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
                  <Typography sx={{ fontSize: '2rem', fontWeight: 800, lineHeight: 1, color: wallet.is_low ? 'error.main' : 'text.primary' }}>
                    {(wallet.unit_balance ?? 0).toLocaleString()}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>units available</Typography>
                </Box>
                <Typography variant="caption" sx={{ color: 'text.secondary', mt: 0.5, display: 'block' }}>
                  {(wallet.allocated_units ?? 0).toLocaleString()} units held by organisations
                  {wallet.pending_allocation_units > 0 &&
                    ` · ${wallet.pending_allocation_units.toLocaleString()} awaiting assignment`}
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                  Automatic assignment: <strong>{wallet.auto_assign_enabled ? 'ON' : 'OFF'}</strong>
                  {wallet.auto_assign_enabled && (capKes !== null
                    ? ` · up to KES ${capKes.toLocaleString()} per top-up`
                    : ' · no amount limit')}
                </Typography>
                {wallet.is_low && (
                  <Alert severity="warning" icon={<AlertTriangle size={16} />} sx={{ mt: 2 }}>
                    The master wallet is low. Top-ups will stop being assigned automatically once it runs out.
                  </Alert>
                )}
                {wallet.pending_allocation_units > wallet.unit_balance && (
                  <Alert severity="error" sx={{ mt: 2 }}>
                    Pending top-ups exceed the pool by{' '}
                    {(wallet.pending_allocation_units - wallet.unit_balance).toLocaleString()} units.
                  </Alert>
                )}
              </Paper>
            )}

            {/* Rates */}
            {!isSuperAdmin && (
              <Paper sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
                  <Typography variant="subtitle2">Your Rates</Typography>
                  {balance?.pricing.source === 'custom' && (
                    <Chip size="small" label="Negotiated" color="primary" variant="outlined" sx={{ height: 20, fontSize: '0.7rem' }} />
                  )}
                </Box>
                {loading ? <CircularProgress size={20} /> : <PricingTable tiers={tiers} dense />}
              </Paper>
            )}

            {/* Request form */}
            {!isSuperAdmin && (
              <Paper sx={{ p: 3 }}>
                <Typography variant="subtitle2" sx={{ mb: 2.5 }}>Request Top-Up</Typography>
                {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
                {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
                {!loading && tiers.length === 0 && (
                  <Alert severity="warning" sx={{ mb: 2 }}>Pricing has not been set up yet. Please contact support.</Alert>
                )}
                <form onSubmit={handleRequest}>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <TextField
                      label="Amount paid (KES)"
                      type="number"
                      value={amount}
                      onChange={e => setAmount(e.target.value)}
                      slotProps={{ htmlInput: { min: 1, step: 1 } }}
                      required
                    />
                    <TextField
                      label="Payment reference"
                      value={paymentRef}
                      onChange={e => setPaymentRef(e.target.value.toUpperCase())}
                      helperText="The M-Pesa or bank confirmation code for this payment."
                      slotProps={{ htmlInput: { maxLength: 64 } }}
                      required
                    />
                    {quote && (
                      <Box sx={{ p: 1.5, bgcolor: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Zap size={14} color="#15803D" />
                        <Typography variant="caption" sx={{ color: '#15803D', fontWeight: 600 }}>
                          ≈ {quote.units.toLocaleString()} units at {fmtPrice(quote.tier.price_per_sms)} per SMS
                        </Typography>
                      </Box>
                    )}
                    {belowMinimum && lowestTier && (
                      <Alert severity="info">
                        The minimum top-up is {Math.max(lowestTier.min_units, 1).toLocaleString()} SMS
                        ({fmtPrice(Number(lowestTier.price_per_sms) * Math.max(lowestTier.min_units, 1))}).
                      </Alert>
                    )}
                    <Button type="submit" variant="contained" disabled={submitting || !quote || paymentRef.trim().length < 4} startIcon={submitting ? <CircularProgress size={14} color="inherit" /> : <CreditCard size={15} />}>
                      Submit Request
                    </Button>
                  </Box>
                </form>
              </Paper>
            )}
          </Box>
        </Grid>

        {/* History table */}
        <Grid size={{ xs: 12, md: 8 }}>
          <Paper>
            <Box sx={{ px: 3, py: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="h3" sx={{ fontSize: '0.9375rem' }}>Top-Up History</Typography>
              <Tooltip title="Refresh"><IconButton size="small" onClick={load}><RefreshCw size={15} /></IconButton></Tooltip>
            </Box>
            <Divider />
            <Table>
              <TableHead>
                <TableRow>
                  {isSuperAdmin && <TableCell>Organisation</TableCell>}
                  <TableCell>Amount (KES)</TableCell>
                  <TableCell>Units</TableCell>
                  <TableCell>Payment ref.</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Requested</TableCell>
                  {isSuperAdmin && <TableCell align="right">Actions</TableCell>}
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  <TableRow><TableCell colSpan={7} align="center" sx={{ py: 5 }}><CircularProgress size={24} /></TableCell></TableRow>
                ) : history.length === 0 ? (
                  <TableRow><TableCell colSpan={7} sx={{ textAlign: 'center', py: 5, color: 'text.secondary', fontSize: '0.875rem', border: 0 }}>No top-up requests yet.</TableCell></TableRow>
                ) : history.map((h) => (
                  <TableRow key={h.id}>
                    {isSuperAdmin && <TableCell sx={{ fontSize: '0.8125rem' }}>{h.organisation_name}</TableCell>}
                    <TableCell sx={{ fontWeight: 600 }}>KES {Number(h.amount_kes).toLocaleString()}</TableCell>
                    <TableCell sx={{ color: 'text.secondary', fontSize: '0.8125rem' }}>
                      {h.units_to_add?.toLocaleString() ?? '—'}
                      {h.price_per_sms && (
                        <Typography variant="caption" sx={{ display: 'block' }}>@ {fmtPrice(h.price_per_sms)}</Typography>
                      )}
                    </TableCell>
                    <TableCell sx={{ fontFamily: 'monospace', fontSize: '0.8125rem' }}>{h.payment_reference || '—'}</TableCell>
                    <TableCell>
                      <Tooltip title={h.notes || ''}><span><StatusBadge status={h.status} /></span></Tooltip>
                    </TableCell>
                    <TableCell sx={{ color: 'text.secondary', fontSize: '0.8125rem' }}>{new Date(h.created_at).toLocaleDateString()}</TableCell>
                    {isSuperAdmin && (
                      <TableCell align="right">
                        {h.status === 'pending' && (
                          <Box sx={{ display: 'flex', gap: 0.75, justifyContent: 'flex-end' }}>
                            <Button size="small" variant="contained" color="success" startIcon={<Check size={13} />} onClick={() => { setConfirmItem(h); setConfirmAction('confirm'); }} disabled={!!actionLoading}>Confirm</Button>
                            <Button size="small" variant="outlined" color="error" startIcon={<X size={13} />} onClick={() => { setConfirmItem(h); setConfirmAction('reject'); }} disabled={!!actionLoading}>Reject</Button>
                          </Box>
                        )}
                      </TableCell>
                    )}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Paper>
        </Grid>
      </Grid>

      {/* Confirm action dialog */}
      <Dialog open={!!confirmItem} onClose={closeAction} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 600 }}>
          {confirmAction === 'confirm' ? 'Confirm Top-Up' : 'Reject Top-Up'}
        </DialogTitle>
        <DialogContent>
          {actionError && <Alert severity="error" sx={{ mb: 2 }}>{actionError}</Alert>}
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {confirmAction === 'confirm'
              ? `Check that payment ${confirmItem?.payment_reference || '(no reference)'} for KES ${Number(confirmItem?.amount_kes ?? 0).toLocaleString()} has arrived. Confirming moves ${confirmItem?.units_to_add?.toLocaleString() ?? '—'} units out of the master wallet into ${confirmItem?.organisation_name ?? 'the organisation'}'s balance.`
              : 'The top-up request will be rejected and no units will be added.'}
          </Typography>
          {confirmAction === 'reject' && (
            <TextField
              label="Reason (shown to the organisation)" fullWidth size="small" sx={{ mt: 2 }}
              value={rejectReason} onChange={e => setRejectReason(e.target.value)}
              placeholder="e.g. Payment not received"
            />
          )}
          {confirmAction === 'confirm' && wallet && confirmItem &&
            wallet.unit_balance < confirmItem.units_to_add && (
            <Alert severity="warning" icon={<AlertTriangle size={16} />} sx={{ mt: 2 }}>
              The master wallet only holds {wallet.unit_balance.toLocaleString()} units. Credit it first.
            </Alert>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
          <Button variant="outlined" size="small" onClick={closeAction}>Cancel</Button>
          <Button variant="contained" size="small" color={confirmAction === 'reject' ? 'error' : 'primary'} onClick={handleAction} disabled={!!actionLoading}>
            {actionLoading ? <CircularProgress size={14} color="inherit" /> : confirmAction === 'confirm' ? 'Confirm' : 'Reject'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Credit the master wallet */}
      <Dialog open={walletDialog} onClose={() => { setWalletDialog(false); setWalletError(''); }} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 600 }}>Credit Master Wallet</DialogTitle>
        <form onSubmit={handleCreditWallet}>
          <DialogContent>
            {walletError && <Alert severity="error" sx={{ mb: 2 }}>{walletError}</Alert>}
            <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
              Add the units you have purchased from the provider. Organisation top-ups are assigned out of
              this pool.
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <TextField
                label="Units"
                type="number"
                value={walletUnits}
                onChange={e => setWalletUnits(e.target.value)}
                slotProps={{ htmlInput: { min: 1, step: 1 } }}
                required
                autoFocus
              />
              <TextField
                label="Note (optional)"
                value={walletNote}
                onChange={e => setWalletNote(e.target.value)}
                placeholder="e.g. Mobivas invoice #1234"
              />
            </Box>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
            <Button variant="outlined" size="small" onClick={() => { setWalletDialog(false); setWalletError(''); }}>Cancel</Button>
            <Button type="submit" variant="contained" size="small" disabled={!walletUnits}>Add Credits</Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* Assignment settings */}
      <Dialog open={settingsOpen} onClose={() => setSettingsOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 600 }}>Top-Up Assignment</DialogTitle>
        <form onSubmit={saveSettings}>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {settingsError && <Alert severity="error">{settingsError}</Alert>}
            <FormControlLabel
              control={<Switch checked={settings.auto_assign_enabled} onChange={e => setSettings(p => ({ ...p, auto_assign_enabled: e.target.checked }))} />}
              label="Credit top-ups automatically"
            />
            <Typography variant="caption" sx={{ color: 'text.secondary', mt: -1.5 }}>
              Payments are not verified automatically yet, so an automatic top-up trusts the reference the customer enters.
            </Typography>
            <TextField
              label="Auto-credit limit per top-up (KES)" type="number" size="small"
              disabled={!settings.auto_assign_enabled}
              value={settings.auto_assign_max_kes}
              onChange={e => setSettings(p => ({ ...p, auto_assign_max_kes: e.target.value }))}
              helperText="Larger top-ups wait for you to confirm. Leave empty for no limit."
              slotProps={{ htmlInput: { min: 0, step: 100 } }}
            />
            <TextField
              label="Low-balance warning (units)" type="number" size="small"
              value={settings.low_balance_threshold}
              onChange={e => setSettings(p => ({ ...p, low_balance_threshold: e.target.value }))}
              slotProps={{ htmlInput: { min: 0, step: 100 } }}
            />
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
            <Button variant="outlined" size="small" onClick={() => setSettingsOpen(false)}>Cancel</Button>
            <Button type="submit" variant="contained" size="small">Save</Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
}
