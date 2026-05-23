import { AnimalApi } from './animal.api';

export interface AdoptionRequestApi {
  id: number;
  animal_id: number;
  full_name: string;
  email: string;
  phone: string;
  property_type: 'apartment' | 'house' | 'farm';
  garden_access: boolean;
  other_pets: boolean;
  household_members: string;
  additional_info: string | null;
  status: 'pending' | 'approved' | 'rejected';
  animal?: AnimalApi;
  created_at?: string;
  updated_at?: string;
}
