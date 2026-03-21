// UTM (External)
import { fromLatLon } from 'utm';

// Interfaces
import { Coordinates } from '@/interfaces';

// Help Functions   —
// Converts a single geo value to a single DMS string.
const singleGeoCoordinatesToDmsString = (
  decimal: number,
  precision: number,
  isLatitude?: boolean,
): string => {
  const abs = Math.abs(decimal);
  const degrees = Math.floor(abs);
  const minutesDecimal = (abs - degrees) * 60;
  const minutes = Math.floor(minutesDecimal);
  const seconds = (minutesDecimal - minutes) * 60;
  const hemisphere = decimal >= 0 ? (isLatitude ? 'N' : 'E') : isLatitude ? 'S' : 'W';
  // trailing zeros removed for readability
  return `${degrees}°${minutes}'${seconds.toFixed(precision).replace(/\.?0+$/, '')}"${hemisphere}`;
};

// ----------------------------------------------------
// DMS: Formats a Coordinates object as a DMS string.
// ----------------------------------------------------
export const geoCoordinatesToDmsString = (
  { lat, lng }: Coordinates,
  precision: number = 10,
): string => {
  const latitude = singleGeoCoordinatesToDmsString(lat, precision, true);
  const longitude = singleGeoCoordinatesToDmsString(lng, precision);

  return `${latitude} ${longitude}`;
};

// ------------------------------------------------------
// GEO: Formats coordinates to a human-readable string.
// ------------------------------------------------------
export const geoCoordinatesToGeoString = (
  { lat, lng }: Coordinates,
  precision: number = 10,
): string =>
  // trailing zeros removed for readability
  `${lng.toFixed(precision).replace(/\.?0+$/, '')} ${lat.toFixed(precision).replace(/\.?0+$/, '')}`;

// -----------------------------------------------------
// UTM: Formats a Coordinates object as a UTM string.
// -----------------------------------------------------
export const geoCoordinatesToUtmString = ({ lat, lng }: Coordinates): string | null => {
  try {
    const { easting, northing, zoneNum, zoneLetter } = fromLatLon(lat, lng);
    return `${zoneNum}${zoneLetter} ${Math.round(easting)} ${Math.round(northing)}`;
  } catch {
    return null;
  }
};
