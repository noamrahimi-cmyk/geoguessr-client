// Interfaces
import { DrawingTool, MapUrlState } from '@/interfaces';

export interface UseMapUrlSyncReturn {
  mapState: MapUrlState;
  updatePosition: (lat: number, lng: number, zoom: number) => void;
  setActiveTool: (tool: DrawingTool) => void;
}
