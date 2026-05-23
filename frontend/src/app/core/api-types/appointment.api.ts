import { AnimalApi } from './animal.api';

export interface AppointmentApi {
  id: number;
  animal_id: number;
  applicant_name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  animal?: AnimalApi;
  created_at?: string;
  updated_at?: string;
}
