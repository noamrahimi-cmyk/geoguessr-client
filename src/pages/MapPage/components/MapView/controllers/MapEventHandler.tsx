// React Leaflet
import { useMapEvents } from 'react-leaflet';

// Local Interfaces
import { MapEventHandlerProps } from './interfaces';

/**
 * Headless controller component — renders nothing.
 * Must live inside a MapContainer to access the Leaflet map via useMapEvents.
 *
 * Listens to map move/zoom events and propagates position changes upward
 * so they can be written to the URL.
 */

export const MapEventHandler = ({ onPositionChange }: MapEventHandlerProps) => {
  useMapEvents({
    moveend: (e) => {
      const center = e.target.getCenter();
      const zoom = e.target.getZoom();
      onPositionChange(center.lat, center.lng, zoom);
    },
    zoomend: (e) => {
      const center = e.target.getCenter();
      const zoom = e.target.getZoom();
      onPositionChange(center.lat, center.lng, zoom);
    },
  });

  return null;
};
