import type { SxProps, Theme } from '@mui/material/styles';

export const mapPageStyles = {
  root: {
    width: '100vw',
    height: '100vh',
    overflow: 'hidden',
    position: 'relative',
  } satisfies SxProps<Theme>,

  mapWrapper: {
    width: '100%',
    height: '100%',
  } satisfies SxProps<Theme>,

  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    px: 2,
    py: 1,
    pointerEvents: 'none',
    '& > *': {
      pointerEvents: 'auto',
    },
  } satisfies SxProps<Theme>,

  userMenuButton: {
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
  } satisfies SxProps<Theme>,

  userMenuTooltip: {
    fontSize: '0.75rem',
  } satisfies SxProps<Theme>,

  activeToolChip: {
    position: 'absolute',
    bottom: 24,
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 1000,
    backdropFilter: 'blur(8px)',
    backgroundColor: 'rgba(21, 101, 192, 0.9)',
    color: 'white',
    fontWeight: 600,
    fontSize: '0.8rem',
    px: 2,
    py: 0.75,
    borderRadius: 3,
    boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
    cursor: 'pointer',
    userSelect: 'none',
    transition: 'opacity 0.2s ease',
  } satisfies SxProps<Theme>,
};
