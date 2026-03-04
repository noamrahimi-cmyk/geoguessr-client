import { useMap } from 'react-leaflet';

import type { DrawingTool } from '@/interfaces';
import { useDrawingControl } from '../hooks';

interface DrawingControlManagerProps {
  activeTool: DrawingTool;
  onDrawComplete: (tool: DrawingTool) => void;
}

/**
 * Headless controller component — renders nothing.
 * Must live inside a MapContainer to access the Leaflet map via useMap.
 *
 * Bridges the drawing tool state (from URL) with the leaflet-draw handlers.
 */
const DrawingControlManager = ({ activeTool, onDrawComplete }: DrawingControlManagerProps) => {
  const map = useMap();
  useDrawingControl(map, activeTool, onDrawComplete);
  return null;
};

export default DrawingControlManager;
