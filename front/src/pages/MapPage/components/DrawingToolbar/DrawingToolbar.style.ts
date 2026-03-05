import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';

export const Container = styled(Box)({
  position: 'absolute',
  left: 16,
  top: '50%',
  transform: 'translateY(-50%)',
  zIndex: 1000,
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
});

export const ToolPaper = styled(Paper)({
  padding: '4px',
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
  backdropFilter: 'blur(8px)',
  backgroundColor: 'rgba(255,255,255,0.92)',
  borderRadius: '16px',
  boxShadow: '0 4px 20px rgba(0,0,0,0.25)',
  border: '1px solid rgba(255,255,255,0.6)',
});

export const ToolButton = styled(IconButton, {
  shouldForwardProp: (prop) => prop !== 'isActive',
})<{ isActive: boolean }>(({ theme, isActive }) => ({
  width: 44,
  height: 44,
  borderRadius: '12px',
  color: isActive ? theme.palette.primary.contrastText : theme.palette.text.secondary,
  backgroundColor: isActive ? theme.palette.primary.main : 'transparent',
  '&:hover': {
    backgroundColor: isActive ? theme.palette.primary.dark : theme.palette.action.hover,
  },
  transition: 'all 0.2s ease',
}));

export const ToolDivider = styled(Divider)({
  marginTop: '2px',
  marginBottom: '2px',
  marginLeft: '4px',
  marginRight: '4px',
});
