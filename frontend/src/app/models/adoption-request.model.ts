import { Animal } from './animal.model';

export interface AdoptionRequest {
  id: number;
  animalId: number;
  fullName: string;
  email: string;
  phone: string;
  propertyType: 'apartment' | 'house' | 'farm';
  gardenAccess: boolean;
  otherPets: boolean;
  householdMembers: string;
  additionalInfo?: string | null;
  status: 'pending' | 'approved' | 'rejected';
  animal?: Animal;
  createdAt?: string;
  updatedAt?: string;
}
