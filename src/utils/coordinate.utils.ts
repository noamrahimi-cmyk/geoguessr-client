// Interfaces
import { Coordinates } from '@/interfaces';

// Constants
import { COORD_TOLERANCE } from '@/constants';

/**
 * Parses a decimal Geo coordinate string into a Coordinates object.
 *
 * Accepted formats:
 *   - "32.0853, 34.7818"
 *   - "32.0853 34.7818"
 *   - "32.0853,34.7818"
 *   - "lat: 32.0853, lng: 34.7818" (key-value style)
 *
 * @returns Coordinates if valid, null otherwise.
 */
export const parseGeoCoordinates = (input: string): Coordinates | null => {
  const trimmed = input.trim();

  // Match two decimal numbers separated by comma, semicolon, or whitespace
  const match = trimmed.match(
    /(?:lat[:\s]*)?(-?\d+(?:\.\d+)?)[,\s;]+(?:lng[:\s]*)?(-?\d+(?:\.\d+)?)/i,
  );

  if (!match) return null;

  const lat = parseFloat(match[1]);
  const lng = parseFloat(match[2]);

  if (!isValidLatitude(lat) || !isValidLongitude(lng)) return null;

  return { lat, lng };
};

export const isValidLatitude = (lat: number): boolean =>
  !isNaN(lat) && lat >= -90 && lat <= 90;

export const isValidLongitude = (lng: number): boolean =>
  !isNaN(lng) && lng >= -180 && lng <= 180;

export const coordsMatch = (a: number, b: number) => Math.abs(a - b) < COORD_TOLERANCE;

/**
 * Formats coordinates to a human-readable string.
 */
export const formatCoordinates = (coords: Coordinates, precision = 6): string =>
  `${coords.lat.toFixed(precision)}, ${coords.lng.toFixed(precision)}`;
