export type Category =
  | 'Housing'
  | 'Employment'
  | 'Education'
  | 'Mental Health'
  | 'Physical Health'
  | 'Legal'
  | 'Life Skills'
  | 'Financial Assistance'
  | 'Other';

export interface Resource {
  id: string;
  name: string;
  provider: string;
  category: Category;
  tags: string[];
  description: string;
  services_offered: string[];
  eligibility_summary: string;
  eligibility_details: string;
  age_min: number | null;
  age_max: number | null;
  for_foster_alumni?: boolean;

  location: {
    address_line1: string;
    address_line2?: string;
    city: string;
    state: string;
    zip: string;
    latitude?: number;
    longitude?: number;
  };

  contact: {
    phone?: string;
    email?: string;
    website_url?: string;
  };

  hours?: string;
  cost: {
    type: 'Free' | 'Sliding scale' | 'Paid';
    details?: string;
  };

  documentation_required: string[];
  accessibility_features: string[];
  last_verified: string;
  is_emergency: boolean;
  notes_for_providers?: string;
}
