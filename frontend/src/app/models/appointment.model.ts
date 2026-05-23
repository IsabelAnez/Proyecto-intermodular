import { Animal } from './animal.model';

export interface Appointment {
  id: number;
  animalId: number;
  applicantName: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  animal?: Animal;
  createdAt?: string;
  updatedAt?: string;
}
