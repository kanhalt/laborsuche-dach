export interface LocationCoords {
  lat: number;
  lng: number;
}

export interface Contact {
  phone: string;
  website: string;
}

export interface Provider {
  id: string;
  name: string;
  category: string;
  services: string[];
  address: string;
  location: LocationCoords;
  contact: Contact;
  self_pay: string;
  price: string;
  price_description?: string;
}

export type FilterState = 'all' | 'blood' | 'dexa_body';
