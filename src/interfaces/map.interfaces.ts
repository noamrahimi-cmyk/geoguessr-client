export type DrawingTool = 'none' | 'radius' | 'polygon';

export interface MapUrlState {
  lat: number;
  lng: number;
  zoom: number;
  tool: DrawingTool;
}

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface DrawnShape {
  id: string;
  type: DrawingTool;
  layer: unknown; // Leaflet layer — typed as unknown to avoid coupling to Leaflet types in shared interfaces
}
