// MUI
import { Box, IconButton, styled } from '@mui/material';

export const DrawerRoot = styled(Box)({
  position: 'absolute',
  top: 0,
  right: 0,
  height: '100%',
  width: 280,
  zIndex: 1000,
  backgroundColor: 'rgba(18, 18, 18, 0.95)',
  backdropFilter: 'blur(12px)',
  boxShadow: '-4px 0 24px rgba(0,0,0,0.5)',
  display: 'flex',
  flexDirection: 'column',
  overflowY: 'auto',
});

export const DrawerHeader = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '12px 16px',
  borderBottom: '1px solid rgba(255,255,255,0.1)',
  flexShrink: 0,
});

export const CloseButton = styled(IconButton)({
  color: 'rgba(255,255,255,0.7)',
  padding: 4,
  '&:hover': {
    color: '#fff',
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
});

export const ItemsList = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
  padding: 12,
  overflowY: 'auto',
  flex: 1,
});

export const ItemCard = styled(Box)({
  position: 'relative',
  borderRadius: 8,
  overflow: 'hidden',
  cursor: 'pointer',
  flexShrink: 0,
  '&:hover .item-overlay': {
    backgroundColor: 'rgba(0,0,0,0.15)',
  },
});

export const ItemImage = styled('img')({
  width: '100%',
  height: 160,
  objectFit: 'cover',
  display: 'block',
});

export const StarsOverlay = styled(Box)({
  position: 'absolute',
  bottom: 8,
  left: 8,
  display: 'flex',
  gap: 2,
});

export const ItemOverlay = styled(Box)({
  position: 'absolute',
  inset: 0,
  transition: 'background-color 0.15s ease',
});
