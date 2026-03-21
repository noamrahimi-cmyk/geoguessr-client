// Constants
import { COORD_TOLERANCE } from '@/constants';

export const coordsMatch = (a: number, b: number) => Math.abs(a - b) < COORD_TOLERANCE;

// Validate latitude and longitude coordinate
export const isValidLatitudeAndLongitude = (lat: number, lng: number): boolean =>
  !isNaN(lat) && !isNaN(lng) && lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180;
