export interface VolunteerApplicationApi {
  id: number;
  name: string;
  email: string;
  phone: string;
  interests: string[];
  availability: 'weekdays-am' | 'weekdays-pm' | 'weekends' | 'flexible';
  motivation: string;
  created_at?: string;
  updated_at?: string;
}
