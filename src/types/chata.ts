export interface Accommodation {
  id: string;
  name: string;
  slug: string;
  headline: string;
  shortDescription: string;
  longDescription: string[];
  locationName: string;
  address: string;
  gpsLat: number;
  gpsLng: number;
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
}

export interface Amenity {
  id: string;
  name: string;
  category: 'interier' | 'kuchyna' | 'kupelna' | 'exterier' | 'deti' | 'sluzby';
  categoryLabel: string;
  icon?: string;
  description?: string;
  isHighlighted: boolean;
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
}

export interface GalleryImage {
  id: number | string;
  accommodationId?: string;
  url: string;
  title: string;
  altText: string;
  category: 'exterier' | 'interier' | 'spalne' | 'kuchyna' | 'kupelne' | 'terasa' | 'deti' | 'okolie' | 'leto' | 'zima';
  categoryLabel: string;
  isHero: boolean;
  sortOrder: number;
  span?: string;
}

export interface NearbyPlace {
  id: string;
  name: string;
  category: 'turistika' | 'cyklotrasy' | 'deti' | 'pes' | 'lyzovanie' | 'kupanie' | 'jedlo' | 'sluzby' | 'dazd' | 'zima' | 'leto';
  categoryLabel: string;
  description: string;
  distanceText: string;
  travelTimeText: string;
  suitableFor: string[];
  gpsLat?: number;
  gpsLng?: number;
  mapUrl: string;
  imageUrl?: string;
  season: 'celorocne' | 'leto' | 'zima';
  difficulty?: 'lahka' | 'stredna' | 'narocna';
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string[];
  category: string;
  heroImage: string;
  altText: string;
  seoTitle: string;
  seoDescription: string;
  publishedAt: string;
  updatedAt: string;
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
