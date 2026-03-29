// MUI
import { Box, Button, styled } from '@mui/material';

export const DrawerRoot = styled(Box)({
  position: 'absolute',
  top: 0,
  right: 0,
  height: '100%',
  width: 300,
  zIndex: 1001,
  backgroundColor: 'rgba(18, 18, 18, 0.95)',
  backdropFilter: 'blur(12px)',
  boxShadow: '-4px 0 24px rgba(0,0,0,0.5)',
  display: 'flex',
  flexDirection: 'column',
  overflowY: 'hidden',
});

export const DrawerHeader = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '12px 16px',
  borderBottom: '1px solid rgba(255,255,255,0.1)',
  flexShrink: 0,
});

export const FiltersList = styled(Box)({
  flex: 1,
  overflowY: 'auto',
});

export const DrawerFooter = styled(Box)({
  display: 'flex',
  gap: 8,
  padding: '12px 16px',
  borderTop: '1px solid rgba(255,255,255,0.1)',
  flexShrink: 0,
});

export const CancelButton = styled(Button)({
  color: 'rgba(255,120,120,0.9)',
  borderColor: 'rgba(255,120,120,0.35)',
  fontSize: '0.75rem',
  padding: '2px 10px',
  minWidth: 'auto',
  '&:hover': {
    color: 'rgba(255,120,120,1)',
    borderColor: 'rgba(255,120,120,0.7)',
    backgroundColor: 'rgba(255,120,120,0.08)',
  },
});

export const ClearButton = styled(Button)({
  flex: 1,
  color: 'rgba(255,255,255,0.65)',
  borderColor: 'rgba(255,255,255,0.2)',
  fontSize: '0.8rem',
  '&:hover': {
    borderColor: 'rgba(255,255,255,0.4)',
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
});

export const SendButton = styled(Button)({
  flex: 2,
  backgroundColor: '#1565C0',
  color: '#fff',
  fontSize: '0.8rem',
  '&:hover': {
    backgroundColor: '#1976D2',
  },
  '&.Mui-disabled': {
    backgroundColor: 'rgba(21,101,192,0.3)',
    color: 'rgba(255,255,255,0.3)',
  },
});
