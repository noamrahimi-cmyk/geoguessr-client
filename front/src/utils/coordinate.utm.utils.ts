// Interfaces
import { Coordinates } from '@/interfaces';

// Utils
import { isValidLatitude, isValidLongitude } from './coordinate.utils';

// ---------------------------------------------------------------------------
// WGS84 ellipsoid constants
// ---------------------------------------------------------------------------
const SEMI_MAJOR_AXIS = 6378137.0; // a — equatorial radius, meters
const FLATTENING = 1 / 298.257223563; // f
const SEMI_MINOR_AXIS = SEMI_MAJOR_AXIS * (1 - FLATTENING); // b

/** First eccentricity squared: e² = 1 - (b/a)² */
const E2 = 1 - (SEMI_MINOR_AXIS / SEMI_MAJOR_AXIS) ** 2;

/** Second eccentricity squared: e'² = e²/(1-e²) */
const EP2 = E2 / (1 - E2);

const SCALE_FACTOR = 0.9996; // k₀ — UTM scale factor at central meridian
const FALSE_EASTING = 500_000; // E₀ (meters)
const FALSE_NORTHING_SOUTH = 10_000_000; // N₀ for southern hemisphere (meters)

// ---------------------------------------------------------------------------
// Valid UTM zone letters (I and O are excluded to avoid confusion with 1 and 0)
// ---------------------------------------------------------------------------
const NORTHERN_LETTERS = 'NPQRSTUVWX'; // zone letters for northern hemisphere
const SOUTHERN_LETTERS = 'CDEFGHJKLM'; // zone letters for southern hemisphere
const ALL_ZONE_LETTERS = SOUTHERN_LETTERS + NORTHERN_LETTERS;

/**
 * Regex for a UTM string: zone number + letter, easting, northing.
 * Example: `36N 668000 3450000`
 */
const UTM_REGEX = new RegExp(`^(\\d{1,2})([${ALL_ZONE_LETTERS}])\\s+(\\d+)\\s+(\\d+)$`, 'i');

// ---------------------------------------------------------------------------
// Inverse UTM → Lat/Lng (Bowring method, WGS84)
// Reference: "Map Projections — A Working Manual", USGS Professional Paper 1395
// ---------------------------------------------------------------------------

/**
 * Converts UTM easting/northing to decimal latitude/longitude.
 *
 * @param zoneNumber — UTM zone number (1–60)
 * @param isNorthern — true for northern hemisphere, false for southern
 * @param easting    — easting in meters
 * @param northing   — northing in meters
 */
const utmToLatLng = (
  zoneNumber: number,
  isNorthern: boolean,
  easting: number,
  northing: number,
): Coordinates => {
  // Remove false easting/northing to get coordinates relative to zone origin
  const x = easting - FALSE_EASTING;
  const y = isNorthern ? northing : northing - FALSE_NORTHING_SOUTH;

  // Central meridian for this zone (degrees)
  const centralMeridian = (zoneNumber - 1) * 6 - 180 + 3;

  // Pre-computed powers of E2 for the series expansion below
  const e4 = E2 * E2;
  const e6 = e4 * E2;

  // Meridional arc: recover footprint latitude (phi1) from the scaled northing
  const M = y / SCALE_FACTOR;
  const mu = M / (SEMI_MAJOR_AXIS * (1 - E2 / 4 - (3 * e4) / 64 - (5 * e6) / 256));

  // e1 is used in the series expansion for the footprint latitude
  const e1 = (1 - Math.sqrt(1 - E2)) / (1 + Math.sqrt(1 - E2));
  const e1_2 = e1 * e1;
  const e1_3 = e1_2 * e1;
  const e1_4 = e1_3 * e1;

  // Footprint latitude (phi1) — inverse Karney series
  const phi1 =
    mu +
    (3 * e1 / 2 - (27 * e1_3) / 32) * Math.sin(2 * mu) +
    ((21 * e1_2) / 16 - (55 * e1_4) / 32) * Math.sin(4 * mu) +
    ((151 * e1_3) / 96) * Math.sin(6 * mu) +
    ((1097 * e1_4) / 512) * Math.sin(8 * mu);

  // Intermediate values at the footprint latitude
  const sinPhi1 = Math.sin(phi1);
  const cosPhi1 = Math.cos(phi1);
  const tanPhi1 = Math.tan(phi1);

  // Radius of curvature in the prime vertical
  const N1 = SEMI_MAJOR_AXIS / Math.sqrt(1 - E2 * sinPhi1 * sinPhi1);
  // Radius of curvature in the meridian
  const R1 = (SEMI_MAJOR_AXIS * (1 - E2)) / (1 - E2 * sinPhi1 * sinPhi1) ** 1.5;

  const T1 = tanPhi1 * tanPhi1; // tan²(phi1)
  const C1 = EP2 * cosPhi1 * cosPhi1; // e'²·cos²(phi1)
  const D = x / (N1 * SCALE_FACTOR); // normalised easting

  const D2 = D * D;
  const D3 = D2 * D;
  const D4 = D3 * D;
  const D5 = D4 * D;
  const D6 = D5 * D;

  // Latitude (radians) — 6th-order series
  const latRad =
    phi1 -
    ((N1 * tanPhi1) / R1) *
      (D2 / 2 -
        (5 + 3 * T1 + 10 * C1 - 4 * C1 * C1 - 9 * EP2) * (D4 / 24) +
        (61 + 90 * T1 + 298 * C1 + 45 * T1 * T1 - 252 * EP2 - 3 * C1 * C1) * (D6 / 720));

  // Longitude (radians) relative to central meridian — 5th-order series
  const lngRad =
    (D -
      (1 + 2 * T1 + C1) * (D3 / 6) +
      (5 - 2 * C1 + 28 * T1 - 3 * C1 * C1 + 8 * EP2 + 24 * T1 * T1) * (D5 / 120)) /
    cosPhi1;

  const lat = (latRad * 180) / Math.PI;
  const lng = centralMeridian + (lngRad * 180) / Math.PI;

  return { lat, lng };
};

/**
 * Parses a UTM coordinate string and converts it to decimal lat/lng.
 *
 * Accepted format: `36N 668000 3450000`
 *   - Zone number: 1–60
 *   - Zone letter: C–X (excluding I and O)
 *   - Easting: typically 100,000–999,999 m (false easting applied)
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

  // Easting valid range (with false easting of 500,000 applied)
  if (easting < 100_000 || easting > 999_999) return null;

  // Northing valid range
  if (northing < 0 || northing > 10_000_000) return null;

  const isNorthern = NORTHERN_LETTERS.includes(zoneLetter);

  const coords = utmToLatLng(zoneNumber, isNorthern, easting, northing);

  if (!isValidLatitude(coords.lat) || !isValidLongitude(coords.lng)) return null;

  return coords;
};
