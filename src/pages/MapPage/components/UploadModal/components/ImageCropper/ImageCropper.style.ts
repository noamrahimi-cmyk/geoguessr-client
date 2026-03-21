// MUI
import { Box, styled } from '@mui/material';

export const ImageWrapper = styled(Box)({
  position: 'relative',
  width: '100%',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: '#0a0a0a',
  borderRadius: 8,
  overflow: 'hidden',

  '& img': {
    maxHeight: 320,
    maxWidth: '100%',
    objectFit: 'contain',
    display: 'block',
  },

  '& .ReactCrop': {
    maxHeight: 320,
  },
});

export const LoadingOverlay = styled(Box)({
  position: 'absolute',
  inset: 0,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 10,
  backgroundColor: 'rgba(0,0,0,0.6)',
  borderRadius: 8,
  zIndex: 10,
});
