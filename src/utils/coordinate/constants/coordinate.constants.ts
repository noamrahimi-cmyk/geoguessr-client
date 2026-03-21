// Local Interfaces
import { CoordinateParseProps } from '../interfaces/coordinate.interfaces';

// Parsers
import {
  dmsStringToGeoCoordinates,
  ddmStringToGeoCoordinates,
  geoStringToGeoCoordinates,
  utmStringToGeoCoordinates,
} from '../CoordinateParsers';

/*
  Ordered list of coordinate parsers.
  Each parser attempts to interpret the input string in its own format and
  returns Coordinates on success or null on failure. Parsers are tried in
  order from most-specific to least-specific to avoid false matches,
  in addition order from most-used format to least-used format.
*/
export const PARSERS: CoordinateParseProps[] = [
  dmsStringToGeoCoordinates, // DMS (must come before DDM)
  ddmStringToGeoCoordinates, // DDM
  geoStringToGeoCoordinates, // (Geo) Plain decimal last
  utmStringToGeoCoordinates, // Utm
];
