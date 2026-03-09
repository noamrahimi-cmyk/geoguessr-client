/**
 * Leaflet default icon fix for Vite/Webpack bundlers.
 * Leaflet's default icon images are resolved at runtime using a relative path
 * that breaks with module bundlers. We override the default icon here.
 */

// Leaflet
import L from 'leaflet';

// Leaflet Icons
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';

delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl,
  iconUrl,
  shadowUrl,
});
