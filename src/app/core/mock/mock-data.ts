import { API_ENDPOINTS } from '../constants/api-endpoints';
import { ApiItemResponse, ApiListResponse } from '../model/structure.models';
import settingsData from './data/settings.json';
import hallsData from './data/halls.json';
import amenitiesData from './data/amenities.json';
import packagesData from './data/packages.json';
import galleryData from './data/gallery.json';
import testimonialsData from './data/testimonials.json';
import {
  Amenity,
  GalleryItem,
  Hall,
  PartyPackage,
  SiteSettings,
  Testimonial,
} from '../model/site.models';

export function listResponse<T>(data: T[]): ApiListResponse<T> {
  return { success: true, statusCode: 200, statusMessage: 'OK', message: '', count: data.length, data };
}

export function itemResponse<T>(data: T): ApiItemResponse<T> {
  return { success: true, statusCode: 200, statusMessage: 'OK', message: '', data };
}

export const MOCK_SETTINGS = settingsData as SiteSettings;
export const MOCK_HALLS = hallsData as Hall[];
export const MOCK_AMENITIES = amenitiesData as Amenity[];
export const MOCK_PACKAGES = packagesData as PartyPackage[];
export const MOCK_GALLERY = galleryData as GalleryItem[];
export const MOCK_TESTIMONIALS = testimonialsData as Testimonial[];

export const MOCK_RESPONSES: Record<string, (body: unknown) => unknown> = {
  [API_ENDPOINTS.SETTINGS.VIEW]: () => itemResponse(MOCK_SETTINGS),
  [API_ENDPOINTS.HALL.LIST]: () => listResponse(MOCK_HALLS),
  [API_ENDPOINTS.HALL.VIEW]: (body) => {
    const slug = (body as { slug?: string }).slug;
    const hall = MOCK_HALLS.find((h) => h.slug === slug);
    return hall
      ? itemResponse(hall)
      : { success: false, statusCode: 404, statusMessage: 'Not Found', message: 'Hall not found', data: null };
  },
  [API_ENDPOINTS.SERVICE.LIST]: () => listResponse(MOCK_AMENITIES),
  [API_ENDPOINTS.PACKAGE.LIST]: () => listResponse(MOCK_PACKAGES),
  [API_ENDPOINTS.GALLERY.LIST]: () => listResponse(MOCK_GALLERY),
  [API_ENDPOINTS.TESTIMONIAL.LIST]: () => listResponse(MOCK_TESTIMONIALS),
  [API_ENDPOINTS.ENQUIRY.CREATE]: () => ({
    success: true,
    statusCode: 201,
    statusMessage: 'Created',
    message: 'Enquiry received',
  }),
};
