import type { SxProps, Theme } from '@mui/material/styles';

export const mapViewStyles = {
  mapContainer: {
    width: '100%',
    height: '100%',
    // Ensure the Leaflet map fills the container
    '& .leaflet-container': {
      width: '100%',
      height: '100%',
    },
  } satisfies SxProps<Theme>,
};
