// React
import { useEffect, useRef } from 'react';

// Leaflet
import L from 'leaflet';

// Leaflet Draw
import 'leaflet-draw';

// Interfaces
import { DrawingTool } from '@/interfaces';

/**
 * Manages Leaflet draw handlers for radius (circle) and polygon drawing tools.
 * Integrates leaflet-draw with the React lifecycle.
 *
 * @param map - The Leaflet map instance (only available inside MapContainer children).
 * @param activeTool - The currently selected drawing tool from URL state.
 * @param onDrawComplete - Called when a shape is successfully drawn; resets the tool.
 */
export const useDrawingControl = (
  map: L.Map | null,
  activeTool: DrawingTool,
  onDrawComplete: (tool: DrawingTool) => void,
) => {
  const handlerRef = useRef<L.Draw.Feature | null>(null);
  const drawnItemsRef = useRef<L.FeatureGroup | null>(null);

  // Initialize the FeatureGroup layer for drawn shapes
  useEffect(() => {
    if (!map) return;

    const drawnItems = L.featureGroup();
    drawnItemsRef.current = drawnItems;
    map.addLayer(drawnItems);

    return () => {
      map.removeLayer(drawnItems);
    };
  }, [map]);

  // Listen for draw:created events to add shapes to the map
  useEffect(() => {
    if (!map) return;

    const handleCreated = (event: L.LeafletEvent) => {
      const e = event as L.DrawEvents.Created;
      drawnItemsRef.current?.addLayer(e.layer);
      onDrawComplete('none');
    };

    map.on(L.Draw.Event.CREATED, handleCreated);
    return () => {
      map.off(L.Draw.Event.CREATED, handleCreated);
    };
  }, [map, onDrawComplete]);

  // Enable/disable draw handlers based on active tool
  useEffect(() => {
    if (!map) return;

    // Disable any active handler first
    if (handlerRef.current) {
      handlerRef.current.disable();
      handlerRef.current = null;
    }

    if (activeTool === 'none') return;

    const drawMap = map as L.DrawMap;

    if (activeTool === 'polygon') {
      handlerRef.current = new L.Draw.Polygon(drawMap, {
        shapeOptions: {
          color: '#1565C0',
          fillColor: '#1565C0',
          fillOpacity: 0.2,
          weight: 2,
        },
      });
    } else if (activeTool === 'radius') {
      handlerRef.current = new L.Draw.Circle(drawMap, {
        shapeOptions: {
          color: '#1565C0',
          fillColor: '#1565C0',
          fillOpacity: 0.2,
          weight: 2,
        },
      });
    }

    handlerRef.current?.enable();

    return () => {
      handlerRef.current?.disable();
      handlerRef.current = null;
    };
  }, [map, activeTool]);
};
