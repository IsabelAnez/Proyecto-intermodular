export interface Animal {
  id: number;
  name: string;
  species: 'dog' | 'cat';
  gender: 'male' | 'female';
  birthDate: string;
  size: 'small' | 'medium' | 'large';
  sociability: number;
  description: string;
  imageUrl: string | null;
  available: boolean;
  createdAt?: string;
}
