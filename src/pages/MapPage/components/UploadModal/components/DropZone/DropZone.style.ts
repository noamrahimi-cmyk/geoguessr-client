// MUI
import { Box, styled } from '@mui/material';

export const DropArea = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'isDragActive' && prop !== 'isLoading',
})<{ isDragActive?: boolean; isLoading?: boolean }>(({ theme, isDragActive, isLoading }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: theme.spacing(1.5),
  minHeight: 220,
  border: `2px dashed ${isDragActive ? theme.palette.primary.main : theme.palette.divider}`,
  borderRadius: theme.shape.borderRadius * 2,
  backgroundColor: isDragActive
    ? theme.palette.primary.light + '18'
    : theme.palette.action.hover,
  cursor: isLoading ? 'default' : 'pointer',
  transition: 'border-color 0.2s, background-color 0.2s',
  outline: 'none',
  userSelect: 'none',

  '&:focus-visible': {
    borderColor: theme.palette.primary.main,
  },
}));
