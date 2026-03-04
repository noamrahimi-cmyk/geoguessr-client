import type { SxProps, Theme } from '@mui/material/styles';

export const loginPageStyles = {
  root: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #0D47A1 0%, #1565C0 40%, #1976D2 100%)',
  } satisfies SxProps<Theme>,

  card: {
    width: '100%',
    maxWidth: 420,
    p: 4,
    borderRadius: 3,
    boxShadow: '0 24px 64px rgba(0,0,0,0.3)',
  } satisfies SxProps<Theme>,

  logoContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    mb: 3,
  } satisfies SxProps<Theme>,

  logoIcon: {
    fontSize: 48,
    color: 'primary.main',
    mb: 1,
  } satisfies SxProps<Theme>,

  title: {
    fontWeight: 700,
    color: 'text.primary',
    letterSpacing: '-0.5px',
  } satisfies SxProps<Theme>,

  subtitle: {
    color: 'text.secondary',
    mt: 0.5,
  } satisfies SxProps<Theme>,

  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
    mt: 3,
  } satisfies SxProps<Theme>,

  submitButton: {
    mt: 1,
    py: 1.5,
    fontSize: '1rem',
    fontWeight: 600,
  } satisfies SxProps<Theme>,

  errorAlert: {
    mt: 1,
  } satisfies SxProps<Theme>,

  demoHint: {
    mt: 2,
    textAlign: 'center',
    color: 'text.secondary',
    fontSize: '0.75rem',
  } satisfies SxProps<Theme>,
};
