export interface PriceItem {
  name: string;
  price: string;
  description?: string;
}

export interface ServiceCategory {
  id: string;
  title: string;
  description: string;
  items: PriceItem[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Testimonial {
  name: string;
  service: string;
  rating: number;
  text: string;
  date?: string;
}

export interface BusinessInfo {
  name: string;
  address: string;
  postalCode: string;
  city: string;
  phone: string;
  email?: string;
  instagramUrl?: string;
  facebookUrl?: string;
  mapEmbedUrl: string;
  bookingUrl: string;
}
