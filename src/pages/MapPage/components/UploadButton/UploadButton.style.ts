// MUI
import { Button, styled } from '@mui/material';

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
