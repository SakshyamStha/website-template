/*
 * MEDIA SETTINGS
 *
 * Images and videos in the palace JSON (and later from the CMS) can be written
 * in two ways:
 *   1. Full address, e.g. "https://cdn.example.com/hall.mp4"   -> used as is.
 *   2. Path only, e.g. "/siddhartha-palace/hall.mp4"            -> the media
 *      base address is put in front of it.
 *
 * Which base address is used (first match wins):
 *   1. "mediaBaseUrl" inside the palace's settings.json (per palace)
 *   2. MEDIA_BASE_URL below (one address for all palaces)
 *   3. nothing: the path is used as it is
 *
 * When the files move to your own VPS, upload them there and change the
 * base address in ONE place. No need to edit every video or image entry.
 * Example: 'https://media.yourdomain.com'
 */
export const MEDIA_BASE_URL = '';

/*
 * Hero, hall and gallery videos play muted and loop, only while on screen.
 * Set to false to turn this off everywhere (saves mobile data).
 * Visitors who prefer reduced motion never get autoplay.
 */
export const MEDIA_AUTOPLAY = true;
