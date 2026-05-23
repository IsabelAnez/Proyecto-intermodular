export interface Event {
  id: number;
  title: string;
  description: string;
  date: string;
  location: string;
  imageUrl: string | null;
  createdAt?: string;
  updatedAt?: string;
}
