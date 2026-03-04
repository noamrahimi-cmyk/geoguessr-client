import type { SxProps, Theme } from '@mui/material/styles';

export const drawingToolbarStyles = {
  container: {
    position: 'absolute',
    left: 16,
    top: '50%',
    transform: 'translateY(-50%)',
    zIndex: 1000,
    display: 'flex',
    flexDirection: 'column',
    gap: 1,
  } satisfies SxProps<Theme>,

  paper: {
    p: 0.5,
    display: 'flex',
    flexDirection: 'column',
    gap: 0.5,
    backdropFilter: 'blur(8px)',
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: 2,
    boxShadow: '0 4px 20px rgba(0,0,0,0.25)',
    border: '1px solid rgba(255,255,255,0.6)',
  } satisfies SxProps<Theme>,

  toolButton: (isActive: boolean): SxProps<Theme> => ({
    width: 44,
    height: 44,
    borderRadius: 1.5,
    color: isActive ? 'primary.contrastText' : 'text.secondary',
    backgroundColor: isActive ? 'primary.main' : 'transparent',
    '&:hover': {
      backgroundColor: isActive ? 'primary.dark' : 'action.hover',
    },
    transition: 'all 0.2s ease',
  }),

  divider: {
    my: 0.25,
    mx: 0.5,
  } satisfies SxProps<Theme>,

  tooltip: {
    fontSize: '0.75rem',
  } satisfies SxProps<Theme>,
};
