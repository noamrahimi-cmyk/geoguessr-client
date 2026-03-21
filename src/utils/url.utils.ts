// Interfaces
import { DrawingTool, MapUrlState } from '@/interfaces';

// Constants
import { DEFAULT_MAP_CENTER, DEFAULT_MAP_ZOOM, QUERY_PARAMS } from '@/constants';

const VALID_TOOLS: DrawingTool[] = ['none', 'radius', 'polygon'];

/**
 * Parses map state from URL search params with safe fallbacks.
 */
export const parseMapUrlState = (searchParams: URLSearchParams): MapUrlState => {
  const lat = parseFloat(searchParams.get(QUERY_PARAMS.MAP.LAT) ?? '');
  const lng = parseFloat(searchParams.get(QUERY_PARAMS.MAP.LNG) ?? '');
  const zoom = parseInt(searchParams.get(QUERY_PARAMS.MAP.ZOOM) ?? '');
  const toolParam = searchParams.get(QUERY_PARAMS.MAP.TOOL) ?? 'none';

  return {
    lat: isNaN(lat) ? DEFAULT_MAP_CENTER.lat : lat,
    lng: isNaN(lng) ? DEFAULT_MAP_CENTER.lng : lng,
    zoom: isNaN(zoom) ? DEFAULT_MAP_ZOOM : zoom,
    tool: VALID_TOOLS.includes(toolParam as DrawingTool) ? (toolParam as DrawingTool) : 'none',
  };
};

/**
 * Builds URL search params from map state, preserving existing params.
 */
export const buildMapUrlParams = (
  existing: URLSearchParams,
  updates: Partial<MapUrlState>,
): URLSearchParams => {
  const params = new URLSearchParams(existing);

  updates.lat !== undefined && params.set(QUERY_PARAMS.MAP.LAT, updates.lat.toFixed(6));
  updates.lng !== undefined && params.set(QUERY_PARAMS.MAP.LNG, updates.lng.toFixed(6));
  updates.zoom !== undefined && params.set(QUERY_PARAMS.MAP.ZOOM, updates.zoom.toString());
  updates.tool !== undefined && params.set(QUERY_PARAMS.MAP.TOOL, updates.tool);

  return params;
};
