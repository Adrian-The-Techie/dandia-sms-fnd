'use client';
import { useState, useEffect, Suspense } from 'react';
import { Box, TextField, Button, Alert, CircularProgress } from '@mui/material';
import { useSearchParams, useRouter } from 'next/navigation';
import AuthShell from '@/components/auth/AuthShell';
import { authService } from '@/lib/services/auth';

function InviteForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get('token') ?? '';

  const [form, setForm] = useState({ first_name: '', last_name: '', password: '', confirm: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!token) setError('Invalid or missing invite token.');
  }, [token]);

  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(p => ({ ...p, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.confirm) { setError('Passwords do not match.'); return; }
    if (form.password.length < 8) { setError('Password must be at least 8 characters.'); return; }
    setLoading(true); setError('');
    try {
      const res = await authService.acceptInvite({ token, ...form });
      const { access, refresh, user } = res.data;
      localStorage.setItem('token', access);
      localStorage.setItem('refresh', refresh);
      localStorage.setItem('user', JSON.stringify(user));
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.detail ?? 'Failed to activate account. The link may have expired.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Activate your account"
      subtitle="Set your name and a password to complete your registration."
      maxWidth={420}
    >
      {error && <Alert severity="error" sx={{ mb: 2.5 }}>{error}</Alert>}

      <form onSubmit={handleSubmit}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Box sx={{ display: 'flex', gap: 1.5 }}>
            <TextField label="First name" required value={form.first_name} onChange={handleChange('first_name')} />
            <TextField label="Last name" value={form.last_name} onChange={handleChange('last_name')} />
          </Box>
          <TextField label="Password" type="password" required value={form.password} onChange={handleChange('password')} />
          <TextField label="Confirm password" type="password" required value={form.confirm} onChange={handleChange('confirm')} />
          <Button type="submit" variant="contained" fullWidth size="large" disabled={loading || !token} sx={{ mt: 1, py: 1.5 }}>
            {loading ? <CircularProgress size={18} color="inherit" /> : 'Activate account'}
          </Button>
        </Box>
      </form>
    </AuthShell>
  );
}

export default function InvitePage() {
  return <Suspense fallback={null}><InviteForm /></Suspense>;
}
