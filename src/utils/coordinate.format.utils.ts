// Utm Library
import { fromLatLon } from 'utm';

// Interfaces
import { Coordinates } from '@/interfaces';

// ---------------------------------------------------------------------------
// DMS formatting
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
 * Uses the `utm` library for the WGS84 → UTM conversion.
 * Returns null for coordinates outside the valid UTM latitude range (-80° to 84°).
 */
export const formatUtmCoordinates = (coords: Coordinates): string | null => {
  try {
    const { easting, northing, zoneNum, zoneLetter } = fromLatLon(coords.lat, coords.lng);
    return `${zoneNum}${zoneLetter} ${Math.round(easting)} ${Math.round(northing)}`;
  } catch {
    return null;
  }
};
