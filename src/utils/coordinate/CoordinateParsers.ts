// UTM (External)
import { toLatLon } from 'utm';

// Utils
import { RegexBuilderCoordinates } from './RegexBuilderCoordinates';

// Local Interfaces
import { CoordinateParseProps } from './interfaces/coordinate.interfaces';

// Help Functions   —
// Validate latitude and longitude coordinate
const isValidLatitudeAndLongitude = (lat: number, lng: number): boolean =>
  !isNaN(lat) && !isNaN(lng) && lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180;

// ---------------------------------------------------------------------------
// DMS  —  "31°15'10.7"N 34°47'29.3"E"  ("66º    1'10.7" s 34°47'29.3"E")
// ---------------------------------------------------------------------------
const DMS_REGEX = new RegexBuilderCoordinates()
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

export const dmsStringToGeoCoordinates: CoordinateParseProps = (input) => {
  const match = input.trim().match(DMS_REGEX);
  if (!match) return null;

  const latSign = match[4].toUpperCase() === 'S' ? -1 : 1;
  const lngSign = match[8].toUpperCase() === 'W' ? -1 : 1;

  const lat =
    (parseInt(match[1]) + parseInt(match[2]) / 60 + parseFloat(match[3]) / 3600) * latSign;
  const lng =
    (parseInt(match[5]) + parseInt(match[6]) / 60 + parseFloat(match[7]) / 3600) * lngSign;

  if (!isValidLatitudeAndLongitude(lat, lng)) return null;

  return { lat, lng };
};

// --------------------------------------------------------------------------------
// DDM  —  "32°15.178' N, 34°47.118' E"  ("66º  10.7' s 34°47.118' E")
// --------------------------------------------------------------------------------
const DDM_REGEX = new RegexBuilderCoordinates()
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

export const ddmStringToGeoCoordinates: CoordinateParseProps = (input) => {
  const match = input.trim().match(DDM_REGEX);
  if (!match) return null;

  const latSign = match[3].toUpperCase() === 'S' ? -1 : 1;
  const lngSign = match[6].toUpperCase() === 'W' ? -1 : 1;

  const lat = (parseInt(match[1]) + parseFloat(match[2]) / 60) * latSign;
  const lng = (parseInt(match[4]) + parseFloat(match[5]) / 60) * lngSign;

  if (!isValidLatitudeAndLongitude(lat, lng)) return null;

  return { lat, lng };
};

// ----------------------------------------------------------------------------------
// Geo  —  "34.7818, 32.0853" ("-34.7818, -32.0853" / "34.7818, -32.0853")
// ----------------------------------------------------------------------------------
const GEO_REGEX = new RegexBuilderCoordinates().signedDecimal().separator().signedDecimal().build();

export const geoStringToGeoCoordinates: CoordinateParseProps = (input) => {
  const match = input.trim().match(GEO_REGEX);
  if (!match) return null;

  const lng = parseFloat(match[1]);
  const lat = parseFloat(match[2]);

  if (!isValidLatitudeAndLongitude(lat, lng)) return null;

  return { lat, lng };
};

// ---------------------------------------------------------------------------------
// UTM  —  "36N 668000 3450000" ("55 C 3564258 29495648" \ "̶1̶0̶0̶ ̶ ̶ ̶I̶2̶2 ̶1̶2̶3̶4̶5̶6̶7̶8̶9")
// ---------------------------------------------------------------------------------
/**
 *   zone number: 1–60
 *   zone letter: C–X, excluding I and O
 */
const UTM_REGEX = new RegexBuilderCoordinates()
  .integer(1, 2)
  .optionalOneSpace()
  .utmZoneLetter()
  .space()
  .integer(4, 7)
  .space()
  .integer(1, 8)
  .build();

export const utmStringToGeoCoordinates: CoordinateParseProps = (input) => {
  const match = input.trim().match(UTM_REGEX);
  if (!match) return null;

  try {
    const { latitude: lat, longitude: lng } = toLatLon(
      parseInt(match[3]), // easting
      parseInt(match[4]), // northing
      parseInt(match[1]), // zone number
      match[2], // zone letter
    );

    if (!isValidLatitudeAndLongitude(lat, lng)) return null;

    return { lat, lng };
  } catch {
    return null;
  }
};
