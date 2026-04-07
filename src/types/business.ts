export interface BusinessHours {
  day: string;
  hours: string;
}

export interface BusinessReview {
  author: string;
  rating: number;
  text: string;
  time: string;
  avatar?: string;
}

export interface BusinessPhoto {
  url: string;
  alt?: string;
}

export interface BusinessData {
  name: string;
  address: string;
  phone?: string;
  website?: string;
  rating?: number;
  reviewCount?: number;
  category?: string;
  hours?: BusinessHours[];
  reviews?: BusinessReview[];
  photos?: BusinessPhoto[];
  placeId?: string;
  lat?: number;
  lng?: number;
  description?: string;
  priceLevel?: string;
}
