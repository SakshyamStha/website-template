import type {
  Amenity,
  GalleryItem,
  Hall,
  PartyPackage,
  SiteSettings,
  Testimonial,
  VideoItem,
} from '../model/site.models';

import buddhaSettings from './data/buddha-palace/settings.json';
import buddhaHalls from './data/buddha-palace/halls.json';
import buddhaAmenities from './data/buddha-palace/amenities.json';
import buddhaPackages from './data/buddha-palace/packages.json';
import buddhaGallery from './data/buddha-palace/gallery.json';
import buddhaTestimonials from './data/buddha-palace/testimonials.json';
import buddhaVideos from './data/buddha-palace/videos.json';

import siddharthaSettings from './data/siddhartha-palace/settings.json';
import siddharthaHalls from './data/siddhartha-palace/halls.json';
import siddharthaAmenities from './data/siddhartha-palace/amenities.json';
import siddharthaPackages from './data/siddhartha-palace/packages.json';
import siddharthaGallery from './data/siddhartha-palace/gallery.json';
import siddharthaTestimonials from './data/siddhartha-palace/testimonials.json';
import siddharthaVideos from './data/siddhartha-palace/videos.json';

/*
 * PALACE REGISTRY
 *
 * Lists every party palace whose mock data ships with the app.
 * Key = palace id = folder name under core/mock/data/.
 * Each palace needs the same seven JSON files:
 * settings, halls, amenities, packages, gallery, testimonials, videos.
 * Use [] in videos.json for a palace without videos.
 *
 * To add a palace: create its data folder, add seven imports above,
 * add one entry below. The new key becomes a valid ACTIVE_PALACE_ID.
 */
export interface PalaceData {
  settings: SiteSettings;
  halls: Hall[];
  amenities: Amenity[];
  packages: PartyPackage[];
  gallery: GalleryItem[];
  testimonials: Testimonial[];
  videos: VideoItem[];
}

export const PALACE_DATA = {
  'buddha-palace': {
    settings: buddhaSettings as SiteSettings,
    halls: buddhaHalls as Hall[],
    amenities: buddhaAmenities as Amenity[],
    packages: buddhaPackages as PartyPackage[],
    gallery: buddhaGallery as GalleryItem[],
    testimonials: buddhaTestimonials as Testimonial[],
    videos: buddhaVideos as VideoItem[],
  },
  'siddhartha-palace': {
    settings: siddharthaSettings as SiteSettings,
    halls: siddharthaHalls as Hall[],
    amenities: siddharthaAmenities as Amenity[],
    packages: siddharthaPackages as PartyPackage[],
    gallery: siddharthaGallery as GalleryItem[],
    testimonials: siddharthaTestimonials as Testimonial[],
    videos: siddharthaVideos as VideoItem[],
  },
} satisfies Record<string, PalaceData>;

export type PalaceId = keyof typeof PALACE_DATA;
