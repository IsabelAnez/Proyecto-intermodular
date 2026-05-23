export interface VolunteerApplication {
  id: number;
  name: string;
  email: string;
  phone: string;
  interests: string[];
  availability: 'weekdays-am' | 'weekdays-pm' | 'weekends' | 'flexible';
  motivation: string;
  createdAt?: string;
  updatedAt?: string;
}
