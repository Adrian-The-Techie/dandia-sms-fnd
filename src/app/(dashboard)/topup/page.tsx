'use client';
import { useEffect, useState } from 'react';
import {
  Box, Paper, Grid, Typography, TextField, Button,
  Alert, CircularProgress, Table, TableHead, TableRow,
  TableCell, TableBody, Divider, Dialog, DialogTitle,
  DialogContent, DialogActions, IconButton, Tooltip
} from '@mui/material';
import { CreditCard, Zap, RefreshCw, Check, X, Wallet, AlertTriangle, PlusCircle } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import PageHeader from '@/components/ui/PageHeader';
import StatusBadge from '@/components/ui/StatusBadge';
import { billingService } from '@/lib/services/billing';

const UNITS_PER_KES_FALLBACK = 1;

export default function TopUpPage() {
  const { isSuperAdmin } = useAuth();
  const [balance, setBalance] = useState<any>(null);
  const [history, setHistory] = useState<any[]>([]);
  const [wallet, setWallet] = useState<any>(null);
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [actionLoading, setActionLoading] = useState('');
  const [actionError, setActionError] = useState('');
  const [confirmItem, setConfirmItem] = useState<any>(null);
  const [confirmAction, setConfirmAction] = useState<'confirm' | 'reject' | null>(null);
  const [walletDialog, setWalletDialog] = useState(false);
  const [walletUnits, setWalletUnits] = useState('');
  const [walletNote, setWalletNote] = useState('');
  const [walletError, setWalletError] = useState('');

  const load = () => {
    setLoading(true);
    Promise.all([
      billingService.balance().then(r => setBalance(r.data)).catch(() => {}),
      billingService.history().then(r => setHistory(r.data.results ?? r.data)).catch(() => {}),
      isSuperAdmin
        ? billingService.masterWallet().then(r => setWallet(r.data)).catch(() => {})
        : Promise.resolve(),
    ]).finally(() => setLoading(false));
  };
  useEffect(load, [isSuperAdmin]);

  const handleRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true); setError(''); setSuccess('');
    try {
      const { data } = await billingService.requestTopUp(Number(amount));
      setSuccess(
        data.detail ??
        (data.auto_assigned
          ? `${data.units_to_add} units have been added to your balance.`
          : 'Top-up request submitted. Your administrator will confirm it shortly.')
      );
      setAmount('');
      load();
    } catch (err: any) {
      setError(err.response?.data?.detail ?? 'Failed to submit request.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleAction = async () => {
    if (!confirmItem || !confirmAction) return;
    setActionLoading(confirmItem.id); setActionError('');
    try {
      if (confirmAction === 'confirm') await billingService.confirm(confirmItem.id);
      else await billingService.reject(confirmItem.id);
      setConfirmItem(null); setConfirmAction(null);
      load();
    } catch (err: any) {
      // A 409 means the master wallet cannot fund this top-up.
      setActionError(err.response?.data?.detail ?? 'Action failed. Please try again.');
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
    } catch (err: any) {
      setWalletError(err.response?.data?.detail ?? 'Failed to credit the master wallet.');
    }
  };

  const unitsPerKes = balance?.units_per_kes ?? UNITS_PER_KES_FALLBACK;
  const unitPreview = amount ? Math.floor(Number(amount) * unitsPerKes) : 0;
  const walletCanCover = !wallet || wallet.unit_balance >= unitPreview;

  return (
    <Box>
      <PageHeader title="Top Up Units" subtitle="Add SMS units to your organisation's balance." />

      <Grid container spacing={3}>
        {/* Balance & Request */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {/* Balance tile */}
            <Paper sx={{ p: 3 }}>
              <Typography variant="subtitle2" sx={{ mb: 2 }}>Current Balance</Typography>
              {loading ? <CircularProgress size={20} /> : (
                <>
                  <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
                    <Typography sx={{ fontSize: '2.25rem', fontWeight: 800, color: 'text.primary', lineHeight: 1 }}>
                      {(balance?.unit_balance ?? 0).toLocaleString()}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>units</Typography>
                  </Box>
                  {balance?.units_per_kes ? (
                    <Typography variant="caption" sx={{ color: 'text.secondary', mt: 0.5, display: 'block' }}>
                      {balance.units_per_kes} units per KES 1
                    </Typography>
                  ) : null}
                </>
              )}
            </Paper>

            {/* Master credit wallet — the pool every top-up is funded from */}
            {isSuperAdmin && wallet && (
              <Paper sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Wallet size={15} />
                    <Typography variant="subtitle2">Master Credit Wallet</Typography>
                  </Box>
                  <Tooltip title="Add credits">
                    <IconButton size="small" onClick={() => setWalletDialog(true)}><PlusCircle size={15} /></IconButton>
                  </Tooltip>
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
                  Automatic assignment on top-up: <strong>{wallet.auto_assign_enabled ? 'ON' : 'OFF'}</strong>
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

            {/* Request form */}
            <Paper sx={{ p: 3 }}>
              <Typography variant="subtitle2" sx={{ mb: 2.5 }}>Request Top-Up</Typography>
              {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
              {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
              <form onSubmit={handleRequest}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <TextField
                    label="Amount (KES)"
                    type="number"
                    value={amount}
                    onChange={e => setAmount(e.target.value)}
                    slotProps={{ htmlInput: { min: 100, step: 100 } }}
                    required
                  />
                  {unitPreview > 0 && (
                    <Box sx={{ p: 1.5, bgcolor: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Zap size={14} color="#15803D" />
                      <Typography variant="caption" sx={{ color: '#15803D', fontWeight: 600 }}>
                        ≈ {unitPreview.toLocaleString()} units
                      </Typography>
                    </Box>
                  )}
                  {unitPreview > 0 && !walletCanCover && (
                    <Alert severity="warning" icon={<AlertTriangle size={16} />}>
                      The master wallet holds {(wallet?.unit_balance ?? 0).toLocaleString()} units, so this
                      request cannot be assigned automatically yet.
                    </Alert>
                  )}
                  <Button type="submit" variant="contained" disabled={submitting || !amount} startIcon={submitting ? <CircularProgress size={14} color="inherit" /> : <CreditCard size={15} />}>
                    Submit Request
                  </Button>
                </Box>
              </form>
            </Paper>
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
                  <TableCell>Amount (KES)</TableCell>
                  <TableCell>Units</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Requested</TableCell>
                  {isSuperAdmin && <TableCell align="right">Actions</TableCell>}
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  <TableRow><TableCell colSpan={5} align="center" sx={{ py: 5 }}><CircularProgress size={24} /></TableCell></TableRow>
                ) : history.length === 0 ? (
                  <TableRow><TableCell colSpan={5} sx={{ textAlign: 'center', py: 5, color: 'text.secondary', fontSize: '0.875rem', border: 0 }}>No top-up requests yet.</TableCell></TableRow>
                ) : history.map((h) => (
                  <TableRow key={h.id}>
                    <TableCell sx={{ fontWeight: 600 }}>KES {Number(h.amount_kes).toLocaleString()}</TableCell>
                    <TableCell sx={{ color: 'text.secondary', fontSize: '0.8125rem' }}>{h.units_to_add?.toLocaleString() ?? '—'}</TableCell>
                    <TableCell><StatusBadge status={h.status} /></TableCell>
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
      <Dialog open={!!confirmItem} onClose={() => { setConfirmItem(null); setConfirmAction(null); setActionError(''); }} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 600 }}>
          {confirmAction === 'confirm' ? 'Confirm Top-Up' : 'Reject Top-Up'}
        </DialogTitle>
        <DialogContent>
          {actionError && <Alert severity="error" sx={{ mb: 2 }}>{actionError}</Alert>}
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {confirmAction === 'confirm'
              ? `This will move ${confirmItem?.units_to_add?.toLocaleString() ?? '—'} units out of the master wallet into ${confirmItem?.organisation_name ?? 'the organisation'}'s balance.`
              : 'The top-up request will be rejected and no units will be added.'}
          </Typography>
          {confirmAction === 'confirm' && wallet && confirmItem &&
            wallet.unit_balance < confirmItem.units_to_add && (
            <Alert severity="warning" icon={<AlertTriangle size={16} />} sx={{ mt: 2 }}>
              The master wallet only holds {wallet.unit_balance.toLocaleString()} units. Credit it first.
            </Alert>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
          <Button variant="outlined" size="small" onClick={() => { setConfirmItem(null); setConfirmAction(null); setActionError(''); }}>Cancel</Button>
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
    </Box>
  );
}
