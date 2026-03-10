// Leaflet
import proj4 from 'proj4';

// Interfaces
import { Coordinates } from '@/interfaces';

// Utils
import { isValidLatitude, isValidLongitude } from './coordinate.utils';

// ---------------------------------------------------------------------------
// UTM zone letter bands (8° each, starting at -80°; X is 12° wide: 72–84°)
// I and O are intentionally omitted to avoid confusion with 1 and 0.
// ---------------------------------------------------------------------------
const UTM_ZONE_LETTERS = 'CDEFGHJKLMNPQRSTUVWX';

/** Returns the UTM zone letter for a given latitude (-80 to 84). */
export const getUtmZoneLetter = (lat: number): string | null => {
  if (lat < -80 || lat > 84) return null;
  // Each band is 8° wide; X (index 19) covers 72–84° (12°)
  const index = lat < 72 ? Math.floor((lat + 80) / 8) : 19;
  return UTM_ZONE_LETTERS[index];
};

/** Returns the UTM zone number (1–60) for a given longitude. */
export const getUtmZoneNumber = (lng: number): number => Math.floor((lng + 180) / 6) + 1;

/**
 * Returns the proj4 UTM projection string for a given zone.
 * Used for both forward (Geo→UTM) and inverse (UTM→Geo) conversions.
 */
const getUtmProjection = (zone: number, isNorthern: boolean): string =>
  `+proj=utm +zone=${zone}${isNorthern ? '' : ' +south'} +datum=WGS84 +units=m +no_defs`;

// EPSG:4326 — standard WGS84 geographic (lon/lat) projection used by proj4
const WGS84 = 'EPSG:4326';

// ---------------------------------------------------------------------------
// Valid UTM zone letters split by hemisphere
// ---------------------------------------------------------------------------
const NORTHERN_LETTERS = 'NPQRSTUVWX';
const SOUTHERN_LETTERS = 'CDEFGHJKLM';
const ALL_ZONE_LETTERS = SOUTHERN_LETTERS + NORTHERN_LETTERS;

/**
 * Regex for a UTM string: zone number + letter, easting, northing.
 * Accepts an optional space between zone number and letter.
 * Example: `36N 668000 3450000` or `36 N 668000 3450000`
 */
const UTM_REGEX = new RegExp(`^(\\d{1,2})\\s*([${ALL_ZONE_LETTERS}])\\s+(\\d+)\\s+(\\d+)$`, 'i');

/**
 * Parses a UTM coordinate string and converts it to decimal lat/lng using proj4.
 *
 * Accepted format: `36N 668000 3450000` or `36 N 668000 3450000`
 *   - Zone number: 1–60
 *   - Zone letter: C–X (excluding I and O)
 *   - Easting: 100,000–999,999 m
 *   - Northing: 0–10,000,000 m
 *
 * @returns Coordinates in decimal degrees if valid, null otherwise.
 */
export const parseUtmCoordinates = (input: string): Coordinates | null => {
  const match = input.trim().match(UTM_REGEX);
  if (!match) return null;

  const zoneNumber = parseInt(match[1], 10);
  const zoneLetter = match[2].toUpperCase();
  const easting = parseInt(match[3], 10);
  const northing = parseInt(match[4], 10);

  // Zone number must be 1–60
  if (zoneNumber < 1 || zoneNumber > 60) return null;

  // Easting valid range (false easting of 500,000 m applied)
  if (easting < 100_000 || easting > 999_999) return null;

  // Northing valid range
  if (northing < 0 || northing > 10_000_000) return null;

  const isNorthern = NORTHERN_LETTERS.includes(zoneLetter);

  try {
    // proj4 input/output order for geographic projections: [x=lng, y=lat]
    const [lng, lat] = proj4(getUtmProjection(zoneNumber, isNorthern), WGS84, [easting, northing]);

    if (!isValidLatitude(lat) || !isValidLongitude(lng)) return null;

    return { lat, lng };
  } catch {
    // proj4 can throw for degenerate inputs
    return null;
  }
};
