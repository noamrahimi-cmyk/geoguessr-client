// React
import { useCallback } from 'react';

// React Router
import { useSearchParams } from 'react-router-dom';

// Utils
import { buildMapUrlParams, parseMapUrlState } from '@/utils';

// Interfaces
import { DrawingTool, MapUrlState } from '@/interfaces';

interface UseMapUrlSyncReturn {
  mapState: MapUrlState;
  updatePosition: (lat: number, lng: number, zoom: number) => void;
  setActiveTool: (tool: DrawingTool) => void;
}

/**
 * Syncs map state (position, zoom, active tool) with URL search params.
 * This makes every map state shareable via URL.
 */
export const useMapUrlSync = (): UseMapUrlSyncReturn => {
  const [searchParams, setSearchParams] = useSearchParams();

  const mapState = parseMapUrlState(searchParams);

  const updatePosition = useCallback(
    (lat: number, lng: number, zoom: number) => {
      setSearchParams(
        (prev) => buildMapUrlParams(prev, { lat, lng, zoom }),
        { replace: true },
      );
    },
    [setSearchParams],
  );

  const setActiveTool = useCallback(
    (tool: DrawingTool) => {
      setSearchParams(
        (prev) => buildMapUrlParams(prev, { tool }),
        { replace: true },
      );
    },
    [setSearchParams],
  );

  return { mapState, updatePosition, setActiveTool };
};
