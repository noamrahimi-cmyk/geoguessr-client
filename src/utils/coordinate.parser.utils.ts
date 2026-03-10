// Interfaces
import { Coordinates } from '@/interfaces';

// Utils
import { parseGeoCoordinates } from './coordinate.utils';
import { parseDmsCoordinates } from './coordinate.dms.utils';
import { parseUtmCoordinates } from './coordinate.utm.utils';

/**
 * A coordinate parser strategy: accepts a raw input string and returns
 * a Coordinates object (decimal lat/lng) if the string matches its format,
 * or null if the format is not recognised or the input is invalid.
 */
type CoordinateParser = (input: string) => Coordinates | null;

/**
 * Ordered list of format-specific parsers.
 * Each parser is tried in turn; the first non-null result is returned.
 *
 * To add a new coordinate format:
 *   1. Create `src/utils/coordinate.<format>.utils.ts` with a named export `parse<Format>Coordinates`.
 *   2. Import it here and append it to PARSERS.
 */
const PARSERS: CoordinateParser[] = [
  parseGeoCoordinates, // Decimal: "31.252973, 34.791462"
  parseDmsCoordinates, // DMS:     "31°15'10.7\"N 34°47'29.3\"E"
  parseUtmCoordinates, // UTM:     "36N 668000 3450000"
];

/**
 * Parses a coordinate string in any supported format.
 * Automatically detects the format and converts to decimal lat/lng.
 *
 * Supported formats (tried in order):
 *   - Geo (decimal): "31.252973, 34.791462"
 *   - DMS:           "31°15'10.7\"N 34°47'29.3\"E"
 *   - UTM:           "36N 668000 3450000"
 *
 * @returns Coordinates if any parser matches, null otherwise.
 */
export const parseCoordinates = (input: string): Coordinates | null => {
  const trimmed = input.trim();
  for (const parse of PARSERS) {
    const result = parse(trimmed);
    if (result !== null) return result;
  }
  return null;
};
