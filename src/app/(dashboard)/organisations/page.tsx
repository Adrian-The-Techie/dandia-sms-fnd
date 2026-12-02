'use client';
import { useCallback, useEffect, useState } from 'react';
import {
  Box, Paper, Table, TableHead, TableRow, TableCell, TableBody,
  Button, Typography, Dialog, DialogTitle, DialogContent,
  DialogActions, TextField, Alert, CircularProgress,
  Divider, IconButton, Tooltip, Chip, ToggleButton, ToggleButtonGroup
} from '@mui/material';
import { Plus, Building2, RefreshCw, Edit2, Trash2, Coins, Tags } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import EmptyState from '@/components/ui/EmptyState';
import { orgsService, type Organisation } from '@/lib/services/organisations';
import { billingService, type PricingTier } from '@/lib/services/billing';
import {
  PricingTable, PricingTiersEditor, toDraft, fromDraft, draftProblem, type TierDraft,
} from '@/components/billing/PricingTiers';
import { apiError } from '@/lib/errors';
import { rows } from '@/lib/types';

type OrgForm = {
  name: string; email: string; phone: string; address: string;
  contact_person: string; contact_person_role: string; contact_person_phone: string; contact_person_email: string;
  logo: File | null;
};

const EMPTY_FORM: OrgForm = {
  name: '', email: '', phone: '', address: '',
  contact_person: '', contact_person_role: '', contact_person_phone: '', contact_person_email: '',
  logo: null,
};

const toFormData = (form: OrgForm) => {
  const fd = new FormData();
  Object.entries(form).forEach(([k, v]) => {
    if (v !== null && v !== '') fd.append(k, v as string | Blob);
  });
  return fd;
};

/** "From KES 0.70" — the lowest price an organisation can reach. */
const fromPrice = (tiers: PricingTier[]) =>
  tiers.length ? `from KES ${Math.min(...tiers.map(t => Number(t.price_per_sms))).toLocaleString(undefined, { maximumFractionDigits: 4 })}` : 'not set';

function OrgFields({ form, setForm, logoLabel }: { form: OrgForm; setForm: (f: (p: OrgForm) => OrgForm) => void; logoLabel: string }) {
  const field = (key: keyof Omit<OrgForm, 'logo'>, label: string, type?: string) => (
    <TextField label={label} type={type} value={form[key]} required={key === 'name'}
      onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))} />
  );
  return (
    <>
      {field('name', 'Organisation name')}
      {field('email', 'Organisation email', 'email')}
      {field('phone', 'Organisation Phone')}
      {field('address', 'Address')}
      <Divider sx={{ my: 1 }}><Typography variant="caption" color="text.secondary">Contact Person Details</Typography></Divider>
      {field('contact_person', 'Name')}
      {field('contact_person_role', 'Role')}
      {field('contact_person_phone', 'Phone')}
      {field('contact_person_email', 'Email', 'email')}
      <Box>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>{logoLabel}</Typography>
        <input type="file" accept="image/*" onChange={e => setForm(p => ({ ...p, logo: e.target.files?.[0] || null }))} />
      </Box>
    </>
  );
}

export default function OrganisationsPage() {
  const [orgs, setOrgs] = useState<Organisation[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState('');

  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<OrgForm>(EMPTY_FORM);
  const [editDialog, setEditDialog] = useState<Organisation | null>(null);
  const [editForm, setEditForm] = useState<OrgForm>(EMPTY_FORM);
  const [deactivateDialog, setDeactivateDialog] = useState<Organisation | null>(null);

  // Pricing: one organisation's rates, or the platform default.
  const [pricingOrg, setPricingOrg] = useState<Organisation | null>(null);
  const [pricingMode, setPricingMode] = useState<'default' | 'custom'>('default');
  const [defaultOpen, setDefaultOpen] = useState(false);
  const [defaultTiers, setDefaultTiers] = useState<PricingTier[]>([]);
  const [draft, setDraft] = useState<TierDraft[]>([]);
  const [pricingError, setPricingError] = useState('');

  const fetchAll = useCallback(() =>
    Promise.all([
      orgsService.list().then(r => setOrgs(rows<Organisation>(r.data))),
      billingService.defaultPricing().then(r => setDefaultTiers(r.data.tiers)),
    ]).finally(() => setLoading(false)), []);
  useEffect(() => { fetchAll(); }, [fetchAll]);
  const load = () => { setLoading(true); fetchAll(); };

  const handleCreate = async () => {
    setActionLoading(true); setError('');
    try {
      await orgsService.create(toFormData(form));
      setOpen(false);
      setForm(EMPTY_FORM);
      load();
    } catch (err) {
      setError(apiError(err, 'Failed to create organisation.'));
    } finally { setActionLoading(false); }
  };

  const handleEditSubmit = async () => {
    if (!editDialog) return;
    setActionLoading(true); setError('');
    try {
      await orgsService.update(editDialog.id, toFormData(editForm));
      setEditDialog(null);
      load();
    } catch (err) {
      setError(apiError(err, 'Failed to update organisation.'));
    } finally { setActionLoading(false); }
  };

  const handleDeactivateSubmit = async () => {
    if (!deactivateDialog) return;
    setActionLoading(true);
    try {
      await orgsService.delete(deactivateDialog.id);
      setDeactivateDialog(null);
      load();
    } finally { setActionLoading(false); }
  };

  const openOrgPricing = (o: Organisation) => {
    setPricingOrg(o);
    setPricingError('');
    setPricingMode(o.pricing.source);
    // Start a custom set from the org's own tiers, or from the default.
    setDraft(toDraft(o.pricing.source === 'custom' ? o.pricing.tiers : defaultTiers.length ? defaultTiers : [{ min_units: 0, price_per_sms: '' }]));
  };

  const openDefaultPricing = () => {
    setDefaultOpen(true);
    setPricingError('');
    setDraft(toDraft(defaultTiers.length ? defaultTiers : [{ min_units: 0, price_per_sms: '' }]));
  };

  const saveOrgPricing = async () => {
    if (!pricingOrg) return;
    setActionLoading(true); setPricingError('');
    try {
      if (pricingMode === 'default') await billingService.resetOrgPricing(pricingOrg.id);
      else await billingService.setOrgPricing(pricingOrg.id, fromDraft(draft));
      setPricingOrg(null);
      load();
    } catch (err) {
      setPricingError(apiError(err, 'Could not save the rates.'));
    } finally { setActionLoading(false); }
  };

  const saveDefaultPricing = async () => {
    setActionLoading(true); setPricingError('');
    try {
      await billingService.setDefaultPricing(fromDraft(draft));
      setDefaultOpen(false);
      load();
    } catch (err) {
      setPricingError(apiError(err, 'Could not save the default rates.'));
    } finally { setActionLoading(false); }
  };

  const draftIssue = draftProblem(draft);
  const customCount = orgs.filter(o => o.pricing.source === 'custom').length;

  return (
    <Box>
      <PageHeader
        title="Organisations"
        subtitle="Manage all client organisations on the platform."
        action={{ label: 'New Organisation', onClick: () => setOpen(true), icon: <Plus size={15} /> }}
      />

      {!loading && defaultTiers.length === 0 && (
        <Alert severity="warning" sx={{ mb: 2 }} action={<Button size="small" onClick={openDefaultPricing}>Set up</Button>}>
          No default pricing yet. Organisations without their own rates cannot top up until it is set.
        </Alert>
      )}

      <Paper>
        <Box sx={{ px: 3, py: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
          <Button size="small" variant="outlined" startIcon={<Tags size={14} />} onClick={openDefaultPricing}>
            Default pricing {defaultTiers.length ? `(${fromPrice(defaultTiers)})` : ''}
          </Button>
          <Tooltip title="Refresh"><IconButton size="small" onClick={load} disabled={loading}><RefreshCw size={15} /></IconButton></Tooltip>
        </Box>
        <Divider />
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Organisation</TableCell>
              <TableCell>Contact Email</TableCell>
              <TableCell>Unit Balance</TableCell>
              <TableCell>Pricing</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow><TableCell colSpan={5} align="center" sx={{ py: 5 }}><CircularProgress size={24} /></TableCell></TableRow>
            ) : orgs.length === 0 ? (
              <TableRow><TableCell colSpan={5} sx={{ border: 0 }}>
                <EmptyState icon={<Building2 />} title="No organisations" description="Create your first organisation to get started." action={{ label: 'New Organisation', onClick: () => setOpen(true) }} />
              </TableCell></TableRow>
            ) : orgs.map((o) => (
              <TableRow key={o.id}>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Box sx={{ width: 32, height: 32, bgcolor: '#F1F5F9', borderRadius: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Building2 size={14} color="#64748B" />
                    </Box>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>{o.name}</Typography>
                  </Box>
                </TableCell>
                <TableCell sx={{ color: 'text.secondary', fontSize: '0.8125rem' }}>{o.email || '—'}</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>{(o.unit_balance ?? 0).toLocaleString()}</TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Chip
                      size="small" variant="outlined"
                      label={o.pricing.source === 'custom' ? 'Custom' : 'Default'}
                      color={o.pricing.source === 'custom' ? 'primary' : 'default'}
                      sx={{ height: 20, fontSize: '0.7rem' }}
                    />
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>{fromPrice(o.pricing.tiers)}</Typography>
                  </Box>
                </TableCell>
                <TableCell align="right">
                  <Tooltip title="Edit">
                    <IconButton size="small" onClick={() => {
                      setEditDialog(o);
                      setEditForm({
                        name: o.name, email: o.email ?? '', phone: o.phone ?? '', address: o.address ?? '',
                        contact_person: o.contact_person ?? '', contact_person_role: o.contact_person_role ?? '',
                        contact_person_phone: o.contact_person_phone ?? '', contact_person_email: o.contact_person_email ?? '',
                        logo: null,
                      });
                    }}>
                      <Edit2 size={14} />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Rates">
                    <IconButton size="small" onClick={() => openOrgPricing(o)}>
                      <Coins size={14} />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Deactivate">
                    <IconButton size="small" color="error" onClick={() => setDeactivateDialog(o)}>
                      <Trash2 size={14} />
                    </IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>

      {/* Create org dialog */}
      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 600 }}>New Organisation</DialogTitle>
        <DialogContent sx={{ pt: '16px !important', display: 'flex', flexDirection: 'column', gap: 2 }}>
          {error && <Alert severity="error">{error}</Alert>}
          <OrgFields form={form} setForm={setForm} logoLabel="Logo" />
          <Typography variant="caption" color="text.secondary">
            New organisations use the default pricing until you give them their own rates.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
          <Button variant="outlined" size="small" onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" size="small" onClick={handleCreate} disabled={actionLoading || !form.name}>
            {actionLoading ? <CircularProgress size={14} color="inherit" /> : 'Create'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* One organisation's rates */}
      <Dialog open={!!pricingOrg} onClose={() => setPricingOrg(null)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 600 }}>Rates — {pricingOrg?.name}</DialogTitle>
        <DialogContent sx={{ pt: '8px !important', display: 'flex', flexDirection: 'column', gap: 2 }}>
          {pricingError && <Alert severity="error">{pricingError}</Alert>}
          <ToggleButtonGroup exclusive size="small" value={pricingMode} onChange={(_, v) => v && setPricingMode(v)}>
            <ToggleButton value="default">Use default pricing</ToggleButton>
            <ToggleButton value="custom">Custom rates</ToggleButton>
          </ToggleButtonGroup>
          {pricingMode === 'default' ? (
            <>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                This organisation pays the platform default and follows any change you make to it.
              </Typography>
              <PricingTable tiers={defaultTiers} dense />
            </>
          ) : (
            <>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                These rates replace the default for this organisation only. Past top-ups keep the price they were bought at.
              </Typography>
              <PricingTiersEditor rows={draft} onChange={setDraft} />
              {draftIssue && <Alert severity="info">{draftIssue}</Alert>}
            </>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
          <Button variant="outlined" size="small" onClick={() => setPricingOrg(null)}>Cancel</Button>
          <Button variant="contained" size="small" onClick={saveOrgPricing}
            disabled={actionLoading || (pricingMode === 'custom' && !!draftIssue)}>
            {actionLoading ? <CircularProgress size={14} color="inherit" /> : 'Save Rates'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Platform default rates */}
      <Dialog open={defaultOpen} onClose={() => setDefaultOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 600 }}>Default Pricing</DialogTitle>
        <DialogContent sx={{ pt: '8px !important', display: 'flex', flexDirection: 'column', gap: 2 }}>
          {pricingError && <Alert severity="error">{pricingError}</Alert>}
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Applies to every organisation without custom rates
            ({(orgs.length - customCount).toLocaleString()} of {orgs.length.toLocaleString()} right now).
            Changes affect new top-ups only.
          </Typography>
          <PricingTiersEditor rows={draft} onChange={setDraft} />
          {draftIssue && <Alert severity="info">{draftIssue}</Alert>}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
          <Button variant="outlined" size="small" onClick={() => setDefaultOpen(false)}>Cancel</Button>
          <Button variant="contained" size="small" onClick={saveDefaultPricing} disabled={actionLoading || !!draftIssue}>
            {actionLoading ? <CircularProgress size={14} color="inherit" /> : 'Save Default'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Edit org dialog */}
      <Dialog open={!!editDialog} onClose={() => setEditDialog(null)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 600 }}>Edit Organisation</DialogTitle>
        <DialogContent sx={{ pt: '16px !important', display: 'flex', flexDirection: 'column', gap: 2 }}>
          {error && <Alert severity="error">{error}</Alert>}
          <OrgFields form={editForm} setForm={setEditForm} logoLabel="Update Logo" />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
          <Button variant="outlined" size="small" onClick={() => setEditDialog(null)}>Cancel</Button>
          <Button variant="contained" size="small" onClick={handleEditSubmit} disabled={actionLoading || !editForm.name}>
            {actionLoading ? <CircularProgress size={14} color="inherit" /> : 'Save Changes'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Deactivate dialog */}
      <Dialog open={!!deactivateDialog} onClose={() => setDeactivateDialog(null)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 600, color: 'error.main' }}>Deactivate Organisation</DialogTitle>
        <DialogContent sx={{ pt: '16px !important' }}>
          <Typography>
            Are you sure you want to deactivate <b>{deactivateDialog?.name}</b>? They will lose access to the platform immediately.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
          <Button variant="outlined" size="small" onClick={() => setDeactivateDialog(null)}>Cancel</Button>
          <Button variant="contained" color="error" size="small" onClick={handleDeactivateSubmit} disabled={actionLoading}>
            {actionLoading ? <CircularProgress size={14} color="inherit" /> : 'Deactivate'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
