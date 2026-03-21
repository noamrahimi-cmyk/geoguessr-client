// Utils
import {
  geoCoordinatesToDmsString,
  geoCoordinatesToGeoString,
  geoCoordinatesToUtmString,
} from '@/utils';

// Interfaces
import { Coordinates } from '@/interfaces';

export const COPY_COORDINATES: {
  labelText: string;
  valueFunc: (coordinates: Coordinates, precision?: number) => string | null;
}[] = [
  { labelText: 'DMS', valueFunc: geoCoordinatesToDmsString },
  { labelText: 'Geo', valueFunc: geoCoordinatesToGeoString },
  { labelText: 'UTM', valueFunc: geoCoordinatesToUtmString },
];
