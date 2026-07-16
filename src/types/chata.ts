export interface Accommodation {
  id: string;
  name: string;
  slug: string;
  headline: string;
  tagline?: string;
  shortDescription: string;
  longDescription: string[];
  locationName: string;
  address: string;
  gpsLat: number;
  gpsLng: number;
  phone?: string;
  email?: string;
  coordinates?: { lat: number; lng: number };
  maxGuests: number;
  fixedBeds: number;
  extraBeds: number;
  bedroomsCount: number;
  bathroomsCount: number;
  toiletsCount: number;
  parkingPlaces: number;
  landSizeM2: number;
  petsAllowed: boolean;
  petPolicy: string;
  ratingValue: number;
  ratingCount: number;
}

export interface Room {
  id: string;
  accommodationId: string;
  name: string;
  floor: string;
  fixedBeds: number;
  extraBeds: number;
  bedDescription: string;
  hasBalcony: boolean;
  hasWifi: boolean;
  description: string;
  beds?: { type: string; count: number }[];
  capacity?: number;
  features?: string[];
}

export type AmenityCategory = 'interier' | 'kuchyna' | 'kupelna' | 'exterier' | 'deti' | 'sluzby' | string;

export interface Amenity {
  id: string;
  name: string;
  category: AmenityCategory;
  categoryLabel: string;
  icon?: string;
  description?: string;
  isHighlighted: boolean;
  isHighlight?: boolean;
}

export interface PriceSeason {
  id: string;
  name: string;
  dateFrom: string;
  dateTo: string;
  weekdayRule: string;
  pricePerObjectNight: number;
  minimumNights: number;
  includedText: string[];
  note?: string;
  notes?: string;
}

export type GalleryCategory = 'exterier' | 'interier' | 'spalne' | 'kuchyna' | 'kupelne' | 'terasa' | 'deti' | 'okolie' | 'leto' | 'zima' | string;

export interface GalleryImage {
  id: number | string;
  accommodationId?: string;
  url: string;
  title: string;
  altText: string;
  alt?: string;
  type?: string;
  category: GalleryCategory;
  categoryLabel: string;
  isHero: boolean;
  sortOrder: number;
  span?: string;
}

export type NearbyCategory = 'turistika' | 'cyklotrasy' | 'deti' | 'pes' | 'lyzovanie' | 'kupanie' | 'jedlo' | 'sluzby' | 'dazd' | 'zima' | 'leto' | 'attraction' | 'service' | string;

export interface NearbyPlace {
  id: string;
  name: string;
  category: NearbyCategory;
  categoryLabel: string;
  description: string;
  distanceText: string;
  distanceKm?: number;
  driveMinutes?: number;
  travelTimeText: string;
  suitableFor: string[];
  gpsLat?: number;
  gpsLng?: number;
  mapUrl: string;
  url?: string;
  imageUrl?: string;
  season: 'celorocne' | 'leto' | 'zima' | string;
  difficulty?: 'lahka' | 'stredna' | 'narocna' | string;
  highlights?: string[];
}

export type FAQCategory = 'booking' | 'stay' | 'facilities' | 'surroundings' | string;

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: FAQCategory;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  summary?: string;
  content: string[];
  category: string;
  heroImage: string;
  coverImage?: string;
  altText: string;
  seoTitle: string;
  seoDescription: string;
  publishedAt: string;
  updatedAt: string;
  readingTimeMinutes?: number;
  author?: string;
  status: 'draft' | 'published' | 'hidden';
}

export interface Inquiry {
  id?: string;
  name: string;
  email: string;
  phone?: string;
  arrivalDate: string;
  departureDate: string;
  adults: number;
  children: number;
  hasPet: boolean;
  message?: string;
  gdprConsent: boolean;
  createdAt?: string;
  status?: 'novy' | 'spracovany' | 'uzavrety';
}
