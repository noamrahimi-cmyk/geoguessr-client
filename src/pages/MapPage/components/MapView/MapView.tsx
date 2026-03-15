// React
import { useCallback } from 'react';

// React Leaflet
import { MapContainer, TileLayer } from 'react-leaflet';

// Local Controllers
import {
  DrawingControlManager,
  FlyToController,
  MapEventHandler,
  ResultDetailPopup,
  SearchMarker,
} from './controllers';

// Local Hooks
import { useMapUrlSync } from './hooks';

// Interfaces
import { DrawingTool } from '@/interfaces';

// Local Interfaces
import { MapViewProps } from './interfaces';

// Constants
import { MAX_ZOOM, MIN_ZOOM, SATELLITE_TILE_ATTRIBUTION, SATELLITE_TILE_URL } from '@/constants';

// Local Styles
import { MapContainerBox } from './MapView.style';

/**
 * Core map component.
 * Renders a full-screen Leaflet map with satellite tiles, URL state sync,
 * coordinate fly-to, search marker, and drawing tool integration.
 */
export const MapView = ({ searchTarget, selectedResult }: MapViewProps) => {
  const { mapState, updatePosition, setActiveTool } = useMapUrlSync();

  const handleDrawComplete = useCallback(
    (tool: DrawingTool) => {
      setActiveTool(tool);
    },
    [setActiveTool],
  );

  return (
    <MapContainerBox>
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
        <FlyToController target={searchTarget} />
        <DrawingControlManager activeTool={mapState.tool} onDrawComplete={handleDrawComplete} />

        {/* Search result marker — replaced on each new search */}
        <SearchMarker target={searchTarget} />

        {/* Result detail popup — shown when a result item is selected */}
        {selectedResult && <ResultDetailPopup item={selectedResult} />}
      </MapContainer>
    </MapContainerBox>
  );
};
