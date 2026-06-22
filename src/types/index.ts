export type ServiceCategory =
  | "transportasi"
  | "wisata"
  | "rombongan"
  | "custom";

export interface ServiceFeature {
  label: string;
}

export interface Service {
  id: string;
  category: ServiceCategory;
  icon: string; // lucide icon name
  title: string;
  shortDescription: string;
  description: string;
  features: ServiceFeature[];
  image: string;
}

export type PackageCategory =
  | "keluarga"
  | "alam"
  | "kota"
  | "religi"
  | "rombongan"
  | "custom";

export interface ItineraryDay {
  day: number;
  title: string;
  activities: string[];
}

export interface TravelPackage {
  id: string;
  slug: string;
  name: string;
  category: PackageCategory;
  duration: string;
  location: string;
  coverImage: string;
  gallery: string[];
  facilities: string[];
  priceEstimate: string;
  priceNote: string;
  shortDescription: string;
  description: string;
  itinerary: ItineraryDay[];
  isPopular?: boolean;
  minPax?: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  message: string;
  tripName: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  title: string;
  category: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface StatItem {
  label: string;
  value: string;
  suffix?: string;
}
