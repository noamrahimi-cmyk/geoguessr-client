import { useCallback } from 'react';
import { MapContainer, TileLayer } from 'react-leaflet';
import Box from '@mui/material/Box';

import {
  MAX_ZOOM,
  MIN_ZOOM,
  SATELLITE_TILE_ATTRIBUTION,
  SATELLITE_TILE_URL,
} from '@/constants';
import type { Coordinates, DrawingTool } from '@/interfaces';

import {
  DrawingControlManager,
  FlyToController,
  MapEventHandler,
} from './controllers';
import { useMapUrlSync } from './hooks';
import { mapViewStyles as styles } from './MapView.style';

interface MapViewProps {
  flyToTarget: Coordinates | null;
}

/**
 * Core map component.
 * Renders a full-screen Leaflet map with satellite tiles, URL state sync,
 * coordinate fly-to, and drawing tool integration.
 */
const MapView = ({ flyToTarget }: MapViewProps) => {
  const { mapState, updatePosition, setActiveTool } = useMapUrlSync();

  const handleDrawComplete = useCallback(
    (tool: DrawingTool) => {
      setActiveTool(tool);
    },
    [setActiveTool],
  );

  return (
    <Box sx={styles.mapContainer}>
      <MapContainer
        center={[mapState.lat, mapState.lng]}
        zoom={mapState.zoom}
        minZoom={MIN_ZOOM}
        maxZoom={MAX_ZOOM}
        zoomControl={false}
        style={{ width: '100%', height: '100%' }}
      >
        {/* Satellite base layer */}
        <TileLayer
          url={SATELLITE_TILE_URL}
          attribution={SATELLITE_TILE_ATTRIBUTION}
          maxZoom={MAX_ZOOM}
        />

        {/* Headless controllers — must be inside MapContainer */}
        <MapEventHandler onPositionChange={updatePosition} />
        <FlyToController target={flyToTarget} />
        <DrawingControlManager
          activeTool={mapState.tool}
          onDrawComplete={handleDrawComplete}
        />
      </MapContainer>
    </Box>
  );
};

export default MapView;
