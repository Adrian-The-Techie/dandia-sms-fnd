/** Shapes of the SMS API's responses (see backend serializers). */

export interface Paginated<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

/** DRF list endpoints are paginated, but tolerate a bare array too. */
export const rows = <T,>(data: Paginated<T> | T[]): T[] => (Array.isArray(data) ? data : data.results ?? []);

export type QueryParams = Record<string, string | number | boolean | undefined>;

export interface SenderID {
  id: string;
  name: string;
  organisations: string[];
  organisation_names: string[];
  requested_by: string | null;
  requested_by_email?: string;
  purpose: string;
  status: 'pending' | 'approved' | 'rejected';
  rejection_reason: string;
  mobivas_sender_id: string;
  is_active: boolean;
  is_default: boolean;
  created_at: string;
}

export interface Message {
  id: string;
  organisation: string;
  sent_by: string | null;
  sender_id_link: string | null;
  sender_name?: string;
  campaign: string | null;
  recipient: string;
  content: string;
  units_used: number;
  status: 'queued' | 'sent' | 'delivered' | 'failed';
  delivered_at: string | null;
  created_at: string;
}

export interface Campaign {
  id: string;
  organisation: string;
  organisation_name: string;
  created_by: string | null;
  created_by_email?: string;
  name: string;
  sender_id: string | null;
  sender_id_name?: string;
  message_body: string;
  recipients: string[];
  status: 'draft' | 'scheduled' | 'sending' | 'sent' | 'failed';
  scheduled_at: string | null;
  sent_at: string | null;
  total_recipients: number;
  delivered_count: number;
  failed_count: number;
  units_used: number;
  created_at: string;
  updated_at: string;
}

export interface Analytics {
  total_messages: number;
  delivered_count: number;
  failed_count: number;
  delivery_rate: number;
  unit_balance: number;
  chart_data: { day: string; full_date: string; sent: number; delivered: number }[];
}

export interface PortalUser {
  id: string;
  email: string;
  username: string;
  first_name: string;
  last_name: string;
  role: 'super_admin' | 'org_admin' | 'user';
  organisation: string | null;
  organisation_name?: string;
  phone: string;
  is_active: boolean;
  invite_accepted: boolean;
  created_at: string;
}
