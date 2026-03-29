// React Leaflet
import { MapContainer, TileLayer } from 'react-leaflet';

// Local Controllers
import {
  DrawingControlManager,
  FlyToController,
  MapEventHandler,
  ResultDetailPopup,
  SearchMarker,
  ShapeRestoreController,
} from './controllers';

// Local Hooks
import { useMapUrlSync } from './hooks';

// Local Interfaces
import { MapViewProps } from './interfaces';

// Constants
import { MAX_ZOOM, MIN_ZOOM, SATELLITE_TILE_ATTRIBUTION, SATELLITE_TILE_URL } from '@/constants';

// Local Styles
import { MapContainerBox } from './MapView.style';

/**
 * Core map component.
 * Renders a full-screen Leaflet map with satellite tiles, URL state sync,
 * coordinate fly-to, search marker, drawing tool integration, and shape restoration.
 */
export const MapView = ({ searchTarget, selectedResult, onShapeCreated }: MapViewProps) => {
  const { mapState, updatePosition } = useMapUrlSync();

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
        <DrawingControlManager activeTool={mapState.tool} onDrawComplete={onShapeCreated} />

        {/* Restores and renders the active shape from URL state */}
        <ShapeRestoreController />

        {/* Search result marker — replaced on each new search */}
        <SearchMarker target={searchTarget} />

        {/* Result detail popup — shown when a result item is selected */}
        {selectedResult && <ResultDetailPopup item={selectedResult} />}
      </MapContainer>
    </MapContainerBox>
  );
};
