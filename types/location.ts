export interface Location {
  id: string;
  name: string;
  description?: string;
  layoutType?: 'grid' | 'custom';
  lat?: number;
  lng?: number;
}
