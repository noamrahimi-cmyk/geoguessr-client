import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import MapIcon from '@mui/icons-material/Map';

export const Root = styled(Box)({
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'linear-gradient(135deg, #0D47A1 0%, #1565C0 40%, #1976D2 100%)',
});

export const Card = styled(Paper)({
  width: '100%',
  maxWidth: 420,
  padding: '32px',
  borderRadius: '24px',
  boxShadow: '0 24px 64px rgba(0,0,0,0.3)',
});

export const LogoContainer = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  marginBottom: '24px',
});

export const LogoIcon = styled(MapIcon)(({ theme }) => ({
  fontSize: 48,
  color: theme.palette.primary.main,
  marginBottom: '8px',
}));

export const Title = styled(Typography)({
  fontWeight: 700,
  letterSpacing: '-0.5px',
});

export const Subtitle = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
  marginTop: '4px',
}));

export const Form = styled('form')({
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
  marginTop: '24px',
});

export const SubmitButton = styled(Button)({
  marginTop: '8px',
  paddingTop: '12px',
  paddingBottom: '12px',
  fontSize: '1rem',
  fontWeight: 600,
});

export const ErrorAlert = styled(Alert)({
  marginTop: '8px',
});

export const DemoHint = styled(Typography)(({ theme }) => ({
  marginTop: '16px',
  textAlign: 'center',
  color: theme.palette.text.secondary,
  fontSize: '0.75rem',
}));
