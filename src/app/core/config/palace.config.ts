import type { PalaceId } from '../mock/palace-registry';

/*
 * ACTIVE PALACE SWITCH
 *
 * This is the only value to edit to choose which party palace the app shows.
 * It must match a folder name in core/mock/data/ AND a key in
 * core/mock/palace-registry.ts. A wrong id fails at compile time.
 *
 * Everything on screen comes from the chosen palace: name, contact details,
 * theme preset, halls, menu packages, amenities, gallery and reviews.
 *
 * Available ids today: 'buddha-palace', 'siddhartha-palace'
 *
 * Used by: core/mock/mock-data.ts
 * Only applies while the app runs on mock data (environment.useMock = true).
 * Rebuild or restart `ng serve` after changing it.
 */
export const ACTIVE_PALACE_ID: PalaceId = 'siddhartha-palace';
