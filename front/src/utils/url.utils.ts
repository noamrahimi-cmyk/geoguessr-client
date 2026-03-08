// Interfaces
import { DrawingTool, MapUrlState } from '@/interfaces';

// Constants
import { DEFAULT_MAP_CENTER, DEFAULT_MAP_ZOOM } from '@/constants';

const VALID_TOOLS: DrawingTool[] = ['none', 'radius', 'polygon'];

/**
 * Parses map state from URL search params with safe fallbacks.
 */
export const parseMapUrlState = (searchParams: URLSearchParams): MapUrlState => {
  const lat = parseFloat(searchParams.get('lat') ?? '');
  const lng = parseFloat(searchParams.get('lng') ?? '');
  const zoom = parseInt(searchParams.get('zoom') ?? '');
  const toolParam = searchParams.get('tool') ?? 'none';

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

  if (updates.lat !== undefined) params.set('lat', updates.lat.toFixed(6));
  if (updates.lng !== undefined) params.set('lng', updates.lng.toFixed(6));
  if (updates.zoom !== undefined) params.set('zoom', updates.zoom.toString());
  if (updates.tool !== undefined) params.set('tool', updates.tool);

  return params;
};
