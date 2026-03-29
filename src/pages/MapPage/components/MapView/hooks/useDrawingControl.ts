// React
import { useEffect, useRef } from 'react';

// Leaflet
import L from 'leaflet';

// Leaflet Draw
import 'leaflet-draw';

// Interfaces
import { DrawingTool, DrawnShapeUrl } from '@/interfaces';

/**
 * Manages Leaflet draw handlers for radius (circle) and polygon drawing tools.
 * Integrates leaflet-draw with the React lifecycle.
 *
 * When a shape is completed, extracts the serialisable shape data and fires
 * onDrawComplete — it does NOT add anything to the map. Shape rendering is
 * exclusively managed by ShapeRestoreController via URL state.
 *
 * @param map - The Leaflet map instance (only available inside MapContainer children).
 * @param activeTool - The currently selected drawing tool from URL state.
 * @param onDrawComplete - Called with the completed shape data.
 */
export const useDrawingControl = (
  map: L.Map | null,
  activeTool: DrawingTool,
  onDrawComplete: (shape: DrawnShapeUrl) => void,
) => {
  const handlerRef = useRef<L.Draw.Feature | null>(null);

  // Extract shape data from the draw:created event and fire the callback
  useEffect(() => {
    if (!map) return;

    const handleCreated = (event: L.LeafletEvent) => {
      const e = event as L.DrawEvents.Created;

      let shape: DrawnShapeUrl;

      if (e.layerType === 'circle') {
        const circle = e.layer as L.Circle;
        const center = circle.getLatLng();
        shape = {
          shapeType: 'circle',
          coordinates: [{ lat: center.lat, lng: center.lng }],
          circleRadius: circle.getRadius(),
        };
      } else {
        const polygon = e.layer as L.Polygon;
        const latLngs = polygon.getLatLngs()[0] as L.LatLng[];
        shape = {
          shapeType: 'polygon',
          coordinates: latLngs.map((ll) => ({ lat: ll.lat, lng: ll.lng })),
        };
      }

      onDrawComplete(shape);
    };

    map.on(L.Draw.Event.CREATED, handleCreated);
    return () => {
      map.off(L.Draw.Event.CREATED, handleCreated);
    };
  }, [map, onDrawComplete]);

  // Enable/disable draw handlers based on active tool
  useEffect(() => {
    if (!map) return;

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
