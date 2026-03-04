import type { SxProps, Theme } from '@mui/material/styles';

export const coordinateSearchBarStyles = {
  container: {
    position: 'absolute',
    top: 16,
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 1000,
    width: '100%',
    maxWidth: 480,
    px: 2,
  } satisfies SxProps<Theme>,

  paper: {
    display: 'flex',
    alignItems: 'center',
    gap: 1,
    px: 2,
    py: 0.75,
    backdropFilter: 'blur(8px)',
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 3,
    boxShadow: '0 4px 24px rgba(0,0,0,0.3)',
    border: '1px solid rgba(255,255,255,0.6)',
  } satisfies SxProps<Theme>,

  searchIcon: {
    color: 'text.secondary',
    flexShrink: 0,
  } satisfies SxProps<Theme>,

  input: {
    flex: 1,
    '& .MuiInputBase-root': {
      fontSize: '0.9rem',
    },
    '& .MuiOutlinedInput-notchedOutline': {
      border: 'none',
    },
    '& .MuiInputBase-input': {
      py: 0.5,
      px: 0,
    },
  } satisfies SxProps<Theme>,

  clearButton: {
    p: 0.5,
    color: 'text.secondary',
  } satisfies SxProps<Theme>,

  searchButton: {
    flexShrink: 0,
    px: 2,
    py: 0.5,
    fontSize: '0.8rem',
    fontWeight: 600,
  } satisfies SxProps<Theme>,

  errorText: {
    position: 'absolute',
    top: '100%',
    left: '50%',
    transform: 'translateX(-50%)',
    mt: 0.5,
    px: 1.5,
    py: 0.5,
    backgroundColor: 'error.main',
    color: 'white',
    borderRadius: 1,
    fontSize: '0.75rem',
    whiteSpace: 'nowrap',
    boxShadow: 2,
  } satisfies SxProps<Theme>,
};
