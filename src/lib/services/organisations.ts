import api from '@/lib/api';
import type { Pricing } from '@/lib/services/billing';

export interface Organisation {
  id: string;
  name: string;
  slug: string;
  email: string;
  phone: string;
  address: string;
  contact_person: string;
  contact_person_role: string;
  contact_person_phone: string;
  contact_person_email: string;
  logo: string | null;
  is_active: boolean;
  unit_balance: number;
  pricing: Pricing;
  member_count: number;
  created_at: string;
}

export const orgsService = {
  list: () => api.get('/organisations/'),
  get: (id: string) => api.get<Organisation>(`/organisations/${id}/`),
  create: (data: FormData) => api.post<Organisation>('/organisations/', data),
  update: (id: string, data: FormData) => api.patch<Organisation>(`/organisations/${id}/`, data),
  delete: (id: string) => api.delete(`/organisations/${id}/`),
};
