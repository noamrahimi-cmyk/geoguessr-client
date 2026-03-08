// MUI
import { Box, styled } from '@mui/material';

export const MapContainerBox = styled(Box)({
  width: '100%',
  height: '100%',
  // Ensure the Leaflet map fills the container
  '& .leaflet-container': {
    width: '100%',
    height: '100%',
  },
});
