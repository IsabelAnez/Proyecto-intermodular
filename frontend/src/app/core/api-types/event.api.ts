export interface EventApi {
  id: number;
  title: string;
  description: string;
  date: string;
  location: string;
  image_url: string | null;
  created_at?: string;
  updated_at?: string;
}
