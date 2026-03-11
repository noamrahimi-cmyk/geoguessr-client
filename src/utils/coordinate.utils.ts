// Interfaces
import { Coordinates } from '@/interfaces';

export const isValidLatitude = (lat: number): boolean =>
  !isNaN(lat) && lat >= -90 && lat <= 90;

export const isValidLongitude = (lng: number): boolean =>
  !isNaN(lng) && lng >= -180 && lng <= 180;

/**
 * Formats coordinates to a human-readable string.
 */
export const formatCoordinates = (coords: Coordinates, precision = 6): string =>
  `${coords.lat.toFixed(precision)}, ${coords.lng.toFixed(precision)}`;
