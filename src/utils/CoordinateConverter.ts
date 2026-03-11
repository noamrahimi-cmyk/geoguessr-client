// Interfaces
import { Coordinates } from '@/interfaces';

// Parsers
import {
  fromDecimalDegrees,
  fromDecimalMinutes,
  fromMinutesSeconds,
  fromUtm,
} from './CoordinateParsers';

/**
 * Ordered list of coordinate parsers.
 *
 * Each parser attempts to interpret the input string in its own format and
 * returns Coordinates on success or null on failure. Parsers are tried in
 * order from most-specific to least-specific to avoid false matches.
 */
const PARSERS: Array<(input: string) => Coordinates | null> = [
  fromMinutesSeconds,   // DMS must come before Decimal-Minutes (both start with degrees)
  fromDecimalMinutes,
  fromUtm,
  fromDecimalDegrees,   // Plain decimal last (most permissive pattern)
];

/**
 * Parses a coordinate string in any supported format and returns decimal
 * lat/lng, or null if the input cannot be recognised.
 *
 * Supported formats:
 *   - Geo decimal:       "32.0853, 34.7818"
 *   - Decimal minutes:   "32°15.178' N, 34°47.118' E"
 *   - DMS:               "31°15'10.7\"N 34°47'29.3\"E"
 *   - UTM:               "36N 668000 3450000"
 */
export const parseCoordinates = (input: string): Coordinates | null => {
  const trimmed = input.trim();
  if (!trimmed) return null;

  for (const parse of PARSERS) {
    const result = parse(trimmed);
    if (result) return result;
  }

  return null;
};
