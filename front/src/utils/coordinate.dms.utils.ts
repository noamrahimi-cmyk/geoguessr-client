// Interfaces
import { Coordinates } from '@/interfaces';

// Utils
import { isValidLatitude, isValidLongitude } from './coordinate.utils';

/**
 * Regex for a single DMS component (degrees, minutes, seconds, hemisphere).
 * Matches patterns like: 31°15'10.7"N
 *
 * Groups:
 *   1 — degrees (integer)
 *   2 — minutes (integer)
 *   3 — seconds (decimal, optional fractional part)
 *   4 — hemisphere letter (N/S or E/W)
 */
const DMS_COMPONENT =
  String.raw`(\d{1,3})[°º]\s*(\d{1,2})['\u2019]\s*(\d{1,2}(?:\.\d+)?)["\u201D]?\s*([NSEWnsew])`;

/**
 * Full DMS regex: latitude component followed by optional whitespace/comma, then longitude component.
 * Example match: 31°15'10.7"N 34°47'29.3"E
 */
const DMS_REGEX = new RegExp(`^${DMS_COMPONENT}[,\\s]+${DMS_COMPONENT}$`);

/**
 * Converts a single DMS component to decimal degrees.
 * For S/W hemispheres the result is negated.
 */
const dmsComponentToDecimal = (
  degrees: number,
  minutes: number,
  seconds: number,
  hemisphere: string,
): number => {
  const decimal = degrees + minutes / 60 + seconds / 3600;
  return hemisphere.toUpperCase() === 'S' || hemisphere.toUpperCase() === 'W' ? -decimal : decimal;
};

/**
 * Parses a DMS (Degrees, Minutes, Seconds) coordinate string.
 *
 * Accepted format: `31°15'10.7"N 34°47'29.3"E`
 * Also supports:
 *   - Optional spaces around separators
 *   - Lowercase hemisphere letters (n/s/e/w)
 *   - Comma or space as separator between lat and lng
 *
 * @returns Coordinates in decimal degrees if valid, null otherwise.
 */
export const parseDmsCoordinates = (input: string): Coordinates | null => {
  const match = input.trim().match(DMS_REGEX);
  if (!match) return null;

  // match indices: [full, latDeg, latMin, latSec, latHemi, lngDeg, lngMin, lngSec, lngHemi]
  const lat = dmsComponentToDecimal(
    parseInt(match[1], 10),
    parseInt(match[2], 10),
    parseFloat(match[3]),
    match[4],
  );
  const lng = dmsComponentToDecimal(
    parseInt(match[5], 10),
    parseInt(match[6], 10),
    parseFloat(match[7]),
    match[8],
  );

  if (!isValidLatitude(lat) || !isValidLongitude(lng)) return null;

  return { lat, lng };
};
