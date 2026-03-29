// MUI
import { Box, IconButton, styled } from '@mui/material';

export const Root = styled(Box)({
  width: '100vw',
  height: '100vh',
  overflow: 'hidden',
  position: 'relative',
});

export const MapWrapper = styled(Box)({
  width: '100%',
  height: '100%',
});

export const UserMenuButton = styled(IconButton)({
  position: 'absolute',
  top: 16,
  right: 16,
  zIndex: 1000,
  backdropFilter: 'blur(8px)',
  backgroundColor: 'rgba(255,255,255,0.92)',
  boxShadow: '0 4px 20px rgba(0,0,0,0.25)',
  '&:hover': {
    backgroundColor: 'rgba(255,255,255,1)',
  },
});
