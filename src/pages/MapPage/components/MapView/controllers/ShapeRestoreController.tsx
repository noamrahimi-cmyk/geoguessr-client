// React
import { useEffect, useRef } from 'react';

// React Leaflet
import { useMap } from 'react-leaflet';

// React Router
import { useSearchParams } from 'react-router-dom';

// Leaflet
import L from 'leaflet';

// Utils
import { parseShapeFromUrl } from '@/utils';

const SHAPE_STYLE: L.PathOptions = {
  color: '#1565C0',
  fillColor: '#1565C0',
  fillOpacity: 0.2,
  weight: 2,
};

/**
 * Headless controller component — renders nothing.
 * Must live inside a MapContainer to access the Leaflet map via useMap.
 *
 * Single source of truth for shape rendering on the map.
 * Reads the shape from URL search params and (re)draws it whenever the URL changes.
 * Replaces the old layer whenever a new shape is drawn or the shape is cleared.
 */
export const ShapeRestoreController = () => {
  const map = useMap();
  const [searchParams] = useSearchParams();
  const drawnItemsRef = useRef<L.FeatureGroup | null>(null);

  // Initialise the FeatureGroup layer that owns all drawn shapes
  useEffect(() => {
    const drawnItems = L.featureGroup();
    drawnItemsRef.current = drawnItems;
    map.addLayer(drawnItems);
    return () => {
      map.removeLayer(drawnItems);
    };
  }, [map]);

  // Redraw whenever the URL shape changes
  useEffect(() => {
    const layer = drawnItemsRef.current;
    if (!layer) return;

    layer.clearLayers();

    const shape = parseShapeFromUrl(searchParams);
    if (!shape) return;

    if (shape.shapeType === 'circle' && shape.circleRadius !== undefined) {
      const center = shape.coordinates[0];
      L.circle([center.lat, center.lng], { ...SHAPE_STYLE, radius: shape.circleRadius }).addTo(
        layer,
      );
    } else if (shape.shapeType === 'polygon') {
      const latLngs = shape.coordinates.map((c) => [c.lat, c.lng] as [number, number]);
      L.polygon(latLngs, SHAPE_STYLE).addTo(layer);
    }
  }, [searchParams]);

  return null;
};
