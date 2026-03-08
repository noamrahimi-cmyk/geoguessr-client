// Interfaces
import { Coordinates } from '@/interfaces';

export const DEFAULT_MAP_CENTER: Coordinates = {
  lat: 31.7683,
  lng: 35.2137,
};

export const DEFAULT_MAP_ZOOM = 8;

export const MIN_ZOOM = 2;
export const MAX_ZOOM = 19;

export const FLY_TO_ZOOM = 14;
export const FLY_TO_DURATION = 1.5; // seconds

/**
 * ESRI World Imagery — free, publicly available satellite tiles.
 * No API key required for standard usage.
 */
export const SATELLITE_TILE_URL =
  'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';

export const SATELLITE_TILE_ATTRIBUTION =
  'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community';

/**
 * OpenStreetMap labels layer — overlaid on satellite for place names.
 */
export const LABELS_TILE_URL = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
export const LABELS_TILE_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

export const AUTH_TOKEN_KEY = 'map_platform_token';
export const AUTH_USER_KEY = 'map_platform_user';
