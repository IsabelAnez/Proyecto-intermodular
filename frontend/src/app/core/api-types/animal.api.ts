export interface AnimalApi {
  id: number;
  name: string;
  species: 'dog' | 'cat';
  gender: 'male' | 'female';
  birth_date: string;
  size: 'small' | 'medium' | 'large';
  sociability: number;
  description: string;
  image_url: string | null;
  available: boolean;
  created_at?: string;
}
