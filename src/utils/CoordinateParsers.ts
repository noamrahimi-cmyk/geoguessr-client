// External
import { toLatLon } from 'utm';

// Interfaces
import { Coordinates } from '@/interfaces';

// Utils
import { isValidLatitude, isValidLongitude } from './coordinate.utils';
import { RegexBuilder } from './RegexBuilder';

// ---------------------------------------------------------------------------
// Geo decimal  —  "32.0853, 34.7818"
// ---------------------------------------------------------------------------

/**
 * Capture groups:
 *   1 — signed lat decimal  (e.g. "32.0853" or "-32.0853")
 *   2 — signed lng decimal
 */
const GEO_REGEX = new RegexBuilder().signedDecimal().separator().signedDecimal().build();

export const fromDecimalDegrees = (input: string): Coordinates | null => {
  const match = input.trim().match(GEO_REGEX);
  if (!match) return null;

  const lat = parseFloat(match[1]);
  const lng = parseFloat(match[2]);

  if (!isValidLatitude(lat) || !isValidLongitude(lng)) return null;

  return { lat, lng };
};

// ---------------------------------------------------------------------------
// Decimal minutes  —  "32°15.178' N, 34°47.118' E"
// ---------------------------------------------------------------------------

/**
 * Capture groups:
 *   1 — lat degrees      4 — lng degrees
 *   2 — lat dec-minutes  5 — lng dec-minutes
 *   3 — lat hemisphere   6 — lng hemisphere
 */
const DECIMAL_MINUTES_REGEX = new RegexBuilder()
  .integer(1, 3)
  .degrees()
  .optionalSpace()
  .decimal()
  .minuteOption()
  .optionalSpace()
  .latHemisphere()
  .separator()
  .integer(1, 3)
  .degrees()
  .optionalSpace()
  .decimal()
  .minuteOption()
  .optionalSpace()
  .lngHemisphere()
  .build();

export const fromDecimalMinutes = (input: string): Coordinates | null => {
  const match = input.trim().match(DECIMAL_MINUTES_REGEX);
  if (!match) return null;

  const latSign = match[3].toUpperCase() === 'S' ? -1 : 1;
  const lngSign = match[6].toUpperCase() === 'W' ? -1 : 1;

  const lat = (parseInt(match[1], 10) + parseFloat(match[2]) / 60) * latSign;
  const lng = (parseInt(match[4], 10) + parseFloat(match[5]) / 60) * lngSign;

  if (!isValidLatitude(lat) || !isValidLongitude(lng)) return null;

  return { lat, lng };
};

// ---------------------------------------------------------------------------
// DMS  —  "31°15'10.7\"N 34°47'29.3\"E"
// ---------------------------------------------------------------------------

/**
 * Capture groups:
 *   1 — lat degrees   5 — lng degrees
 *   2 — lat minutes   6 — lng minutes
 *   3 — lat seconds   7 — lng seconds
 *   4 — lat hemi      8 — lng hemi
 */
const DMS_REGEX = new RegexBuilder()
  .integer(1, 3)
  .degrees()
  .optionalSpace()
  .integer(1, 2)
  .minuteMark()
  .optionalSpace()
  .decimal()
  .secondMark()
  .optionalSpace()
  .latHemisphere()
  .separator()
  .integer(1, 3)
  .degrees()
  .optionalSpace()
  .integer(1, 2)
  .minuteMark()
  .optionalSpace()
  .decimal()
  .secondMark()
  .optionalSpace()
  .lngHemisphere()
  .build();

export const fromMinutesSeconds = (input: string): Coordinates | null => {
  const match = input.trim().match(DMS_REGEX);
  if (!match) return null;

  const latSign = match[4].toUpperCase() === 'S' ? -1 : 1;
  const lngSign = match[8].toUpperCase() === 'W' ? -1 : 1;

  const lat =
    (parseInt(match[1], 10) + parseInt(match[2], 10) / 60 + parseFloat(match[3]) / 3600) *
    latSign;
  const lng =
    (parseInt(match[5], 10) + parseInt(match[6], 10) / 60 + parseFloat(match[7]) / 3600) *
    lngSign;

  if (!isValidLatitude(lat) || !isValidLongitude(lng)) return null;

  return { lat, lng };
};

// ---------------------------------------------------------------------------
// UTM  —  "36N 668000 3450000"
// ---------------------------------------------------------------------------

/**
 * Capture groups:
 *   1 — zone number (1–60)
 *   2 — zone letter (C–X, excluding I and O)
 *   3 — easting
 *   4 — northing
 */
const UTM_REGEX = new RegexBuilder()
  .integer(1, 2)
  .optionalOneSpace()
  .utmZoneLetter()
  .space()
  .integer(4, 7)
  .space()
  .integer(1, 8)
  .build();

export const fromUtm = (input: string): Coordinates | null => {
  const match = input.trim().match(UTM_REGEX);
  if (!match) return null;

  try {
    const { latitude: lat, longitude: lng } = toLatLon(
      parseInt(match[3], 10), // easting
      parseInt(match[4], 10), // northing
      parseInt(match[1], 10), // zone number
      match[2],               // zone letter
    );

    if (!isValidLatitude(lat) || !isValidLongitude(lng)) return null;

    return { lat, lng };
  } catch {
    return null;
  }
};
