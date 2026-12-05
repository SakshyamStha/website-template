export type ArtVariant = 'arch' | 'hall' | 'garden' | 'feast' | 'lattice';

export type MediaType = 'mp4' | 'youtube';

export interface MediaVideo {
  type: MediaType;
  url: string;
  poster: string | null;
}

export interface VideoItem {
  id: number;
  title: string;
  caption: string;
  video: MediaVideo;
}

export interface ThemeConfig {
  preset: string;
  seeds: Record<string, string>;
}

export interface NavLink {
  label: string;
  target: string;
}

export interface HeroFact {
  value: string;
  label: string;
}

export interface HeroContent {
  badge: string;
  title: string;
  lead: string;
  primaryCta: string;
  secondaryCta: string;
  facts: HeroFact[];
  captionTitle: string;
  captionText: string;
  image: string | null;
  video?: MediaVideo | null;
}

export interface SectionCopy {
  title: string;
  lead: string;
}

export interface SectionsCopy {
  halls: SectionCopy;
  services: SectionCopy;
  packages: SectionCopy;
  gallery: SectionCopy;
  reviews: SectionCopy;
  enquiry: SectionCopy;
  videos?: SectionCopy;
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

export interface OpeningHours {
  days: string;
  time: string;
}

export interface SocialLink {
  label: string;
  url: string;
}

export interface PoweredBy {
  label: string;
  url: string;
}

export interface SiteSettings {
  name: string;
  tagline: string;
  description: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  currency: string;
  hours: OpeningHours[];
  socials: SocialLink[];
  poweredBy: PoweredBy | null;
  theme: ThemeConfig;
  navigation: NavLink[];
  hero: HeroContent;
  sections: SectionsCopy;
  eventTypes: string[];
  stats: StatItem[];
  priceNote: string;
  mediaBaseUrl?: string;
}

export interface HallCapacity {
  label: string;
  value: string;
}

export interface HallPhoto {
  image: string;
  caption: string;
}

export interface Hall {
  id: number;
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  description: string[];
  capacity: number | null;
  area: string | null;
  floor: string;
  bestFor: string;
  capacities: HallCapacity[];
  features: string[];
  art: ArtVariant;
  image: string | null;
  video?: MediaVideo | null;
  gallery: HallPhoto[];
}

export interface Amenity {
  id: number;
  name: string;
  text: string;
  tag: string;
}

export interface PartyPackage {
  id: number;
  name: string;
  blurb: string;
  pricePerPlate: number;
  minGuests: number | null;
  featured: boolean;
  includes: string[];
  menuUrl: string | null;
}

export interface GalleryItem {
  id: number;
  caption: string;
  art: ArtVariant;
  image: string | null;
  video?: MediaVideo | null;
}

export interface Testimonial {
  id: number;
  quote: string;
  name: string;
  occasion: string;
}

export interface EnquiryRequest {
  name: string;
  phone: string;
  email: string | null;
  event_type: string;
  event_date: string;
  guests: number;
  message: string | null;
}

export interface EnquiryDraft {
  eventType: string;
  date: string;
  guests: number;
  message: string;
}
