// React
import { useEffect } from 'react';

// React Leaflet
import { useMap } from 'react-leaflet';

// Local Interfaces
import { FlyToControllerProps } from './interfaces';

// Constants
import { FLY_TO_DURATION, FLY_TO_ZOOM } from '@/constants';

/**
 * Headless controller component — renders nothing.
 * Must live inside a MapContainer to access the Leaflet map via useMap.
 *
 * Smoothly flies the map to the target coordinates when they change.
 */
export const FlyToController = ({ target }: FlyToControllerProps) => {
  const map = useMap();

  useEffect(() => {
    if (!target) return;
    map.flyTo([target.lat, target.lng], FLY_TO_ZOOM, { duration: FLY_TO_DURATION });
  }, [map, target]);

  return null;
};
