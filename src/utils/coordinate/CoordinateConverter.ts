// Local Interfaces
import { CoordinateParseProps } from './interfaces/coordinate.interfaces';

// Local Constants
import { PARSERS } from './constants';

/**
 * Parses a coordinate string in any supported format and returns decimal
 * lat/lng, or null if the input cannot be recognised.
 *
 * Supported formats (PARSERS constants):
 *   - DMS:               "31°15'10.7\"N 34°47'29.3\"E"
 *   - Decimal minutes (DDM):   "32°15.178' N, 34°47.118' E"
 *   - Geo decimal:       "34.7818, 32.0853"
 *   - UTM:               "36N 668000 3450000"
 */
export const parseCoordinates: CoordinateParseProps = (input) => {
  const trimmed = input.trim();
  if (!trimmed) return null;

  for (const parse of PARSERS) {
    const result = parse(trimmed);
    if (result) return result;
  }

  return null;
};
