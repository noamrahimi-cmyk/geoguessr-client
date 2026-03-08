// React Leaflet
import { useMap } from 'react-leaflet';

// Local Hooks
import { useDrawingControl } from '../hooks';

// Local Interfaces
import { DrawingControlManagerProps } from './interfaces';

/**
 * Headless controller component — renders nothing.
 * Must live inside a MapContainer to access the Leaflet map via useMap.
 *
 * Bridges the drawing tool state (from URL) with the leaflet-draw handlers.
 */
export const DrawingControlManager = ({
  activeTool,
  onDrawComplete,
}: DrawingControlManagerProps) => {
  const map = useMap();
  useDrawingControl(map, activeTool, onDrawComplete);
  return null;
};
