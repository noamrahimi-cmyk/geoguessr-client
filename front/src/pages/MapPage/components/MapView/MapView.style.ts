// MUI
import { Box } from '@mui/material';
import { styled } from '@mui/material/styles';

export const MapContainerBox = styled(Box)({
  width: '100%',
  height: '100%',
  // Ensure the Leaflet map fills the container
  '& .leaflet-container': {
    width: '100%',
    height: '100%',
  },
});
