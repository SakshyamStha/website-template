import { API_ENDPOINTS } from '../constants/api-endpoints';
import { ApiItemResponse, ApiListResponse } from '../model/structure.models';
import { ACTIVE_PALACE_ID } from '../config/palace.config';
import { PALACE_DATA, PalaceData } from './palace-registry';

export function listResponse<T>(data: T[]): ApiListResponse<T> {
  return { success: true, statusCode: 200, statusMessage: 'OK', message: '', count: data.length, data };
}

export function itemResponse<T>(data: T): ApiItemResponse<T> {
  return { success: true, statusCode: 200, statusMessage: 'OK', message: '', data };
}

const palace = (PALACE_DATA as Record<string, PalaceData>)[ACTIVE_PALACE_ID];
if (!palace) {
  throw new Error(
    `Unknown ACTIVE_PALACE_ID "${ACTIVE_PALACE_ID}". Valid ids: ${Object.keys(PALACE_DATA).join(', ')}`,
  );
}

export const MOCK_SETTINGS = palace.settings;
export const MOCK_HALLS = palace.halls;
export const MOCK_AMENITIES = palace.amenities;
export const MOCK_PACKAGES = palace.packages;
export const MOCK_GALLERY = palace.gallery;
export const MOCK_TESTIMONIALS = palace.testimonials;
export const MOCK_VIDEOS = palace.videos;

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
  [API_ENDPOINTS.VIDEO.LIST]: () => listResponse(MOCK_VIDEOS),
  [API_ENDPOINTS.ENQUIRY.CREATE]: () => ({
    success: true,
    statusCode: 201,
    statusMessage: 'Created',
    message: 'Enquiry received',
  }),
};
