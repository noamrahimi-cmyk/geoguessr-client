// Leaflet
import proj4 from 'proj4';

// Interfaces
import { Coordinates } from '@/interfaces';

// Utils
import { getUtmZoneLetter, getUtmZoneNumber } from './coordinate.utm.utils';

// EPSG:4326 — standard WGS84 geographic (lon/lat) projection used by proj4
const WGS84 = 'EPSG:4326';

/**
 * Returns the proj4 UTM projection string for a given zone.
 * Shared between parsing and formatting — duplicated here to avoid
 * importing the full parser in format-only contexts.
 */
const getUtmProjection = (zone: number, isNorthern: boolean): string =>
  `+proj=utm +zone=${zone}${isNorthern ? '' : ' +south'} +datum=WGS84 +units=m +no_defs`;

// ---------------------------------------------------------------------------
// DMS formatting helpers
// ---------------------------------------------------------------------------

/**
 * Converts a single decimal degree value to a DMS string component.
 *
 * @param decimal   — signed decimal degrees
 * @param posLetter — hemisphere letter for positive values ('N' or 'E')
 * @param negLetter — hemisphere letter for negative values ('S' or 'W')
 */
const decimalToDmsComponent = (
  decimal: number,
  posLetter: string,
  negLetter: string,
): string => {
  const abs = Math.abs(decimal);
  const degrees = Math.floor(abs);
  const minutesDecimal = (abs - degrees) * 60;
  const minutes = Math.floor(minutesDecimal);
  const seconds = (minutesDecimal - minutes) * 60;
  const hemisphere = decimal >= 0 ? posLetter : negLetter;
  // Seconds formatted to 2 decimal places; trailing zeros removed for readability
  return `${degrees}°${minutes}'${seconds.toFixed(2).replace(/\.?0+$/, '')}"${hemisphere}`;
};

/**
 * Formats a Coordinates object as a DMS string.
 *
 * Example output: `31°15'10.7"N 34°47'29.26"E`
 *
 * @param coords — decimal lat/lng
 */
export const formatDmsCoordinates = (coords: Coordinates): string => {
  const lat = decimalToDmsComponent(coords.lat, 'N', 'S');
  const lng = decimalToDmsComponent(coords.lng, 'E', 'W');
  return `${lat} ${lng}`;
};

// ---------------------------------------------------------------------------
// UTM formatting
// ---------------------------------------------------------------------------

/**
 * Formats a Coordinates object as a UTM string.
 *
 * Example output: `36N 668890 3451234`
 *
 * Uses proj4 for the WGS84 → UTM conversion.
 * Returns null for coordinates outside the valid UTM latitude range (-80° to 84°).
 *
 * @param coords — decimal lat/lng
 */
export const formatUtmCoordinates = (coords: Coordinates): string | null => {
  const zoneLetter = getUtmZoneLetter(coords.lat);
  if (!zoneLetter) return null;

  const zoneNumber = getUtmZoneNumber(coords.lng);
  const isNorthern = coords.lat >= 0;

  try {
    // proj4 input/output order for geographic projections: [x=lng, y=lat]
    const [easting, northing] = proj4(
      WGS84,
      getUtmProjection(zoneNumber, isNorthern),
      [coords.lng, coords.lat],
    );

    return `${zoneNumber}${zoneLetter} ${Math.round(easting)} ${Math.round(northing)}`;
  } catch {
    return null;
  }
};
