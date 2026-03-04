import { useEffect } from 'react';
import { useMap } from 'react-leaflet';

import { FLY_TO_DURATION, FLY_TO_ZOOM } from '@/constants';
import type { Coordinates } from '@/interfaces';

interface FlyToControllerProps {
  target: Coordinates | null;
}

/**
 * Headless controller component — renders nothing.
 * Must live inside a MapContainer to access the Leaflet map via useMap.
 *
 * Smoothly flies the map to the target coordinates when they change.
 */
const FlyToController = ({ target }: FlyToControllerProps) => {
  const map = useMap();

  useEffect(() => {
    if (!target) return;
    map.flyTo([target.lat, target.lng], FLY_TO_ZOOM, { duration: FLY_TO_DURATION });
  }, [map, target]);

  return null;
};

export default FlyToController;
