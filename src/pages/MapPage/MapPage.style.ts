// MUI
import { Box, Button, IconButton, Typography, styled } from '@mui/material';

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

export const ActiveToolChip = styled(Box)({
  position: 'absolute',
  bottom: 24,
  left: '50%',
  transform: 'translateX(-50%)',
  zIndex: 1000,
  backdropFilter: 'blur(8px)',
  backgroundColor: 'rgba(21, 101, 192, 0.9)',
  color: 'white',
  padding: '6px 16px',
  borderRadius: '24px',
  boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
  cursor: 'pointer',
  userSelect: 'none',
  transition: 'opacity 0.2s ease',
});

export const ActiveToolText = styled(Typography)({
  fontWeight: 600,
  fontSize: '0.8rem',
  color: 'inherit',
});

export const UploadButtonRoot = styled(Button)({
  position: 'absolute',
  top: 16,
  right: 72,         // sits to the left of the 40px logout IconButton (16 + 40 + 16 gap)
  zIndex: 1000,
  backdropFilter: 'blur(8px)',
  backgroundColor: 'rgba(255,255,255,0.92)',
  color: '#1a1a1a',
  boxShadow: '0 4px 20px rgba(0,0,0,0.25)',
  textTransform: 'none',
  fontWeight: 600,
  gap: 6,
  '&:hover': {
    backgroundColor: 'rgba(255,255,255,1)',
    boxShadow: '0 6px 24px rgba(0,0,0,0.3)',
  },
});
