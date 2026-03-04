import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import MapIcon from '@mui/icons-material/Map';

import { ROUTES } from '@/constants';
import { useAuth } from '@/hooks';
import type { LoginCredentials } from '@/interfaces';

import { loginPageStyles as styles } from './Login.style';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [credentials, setCredentials] = useState<LoginCredentials>({
    username: '',
    password: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const from = (location.state as { from?: { pathname: string } })?.from?.pathname ?? ROUTES.MAP;

  const handleChange = (field: keyof LoginCredentials) => (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setCredentials((prev) => ({ ...prev, [field]: event.target.value }));
    if (error) setError(null);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!credentials.username.trim() || !credentials.password.trim()) {
      setError('Please enter both username and password.');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      await login(credentials);
      navigate(from, { replace: true });
    } catch {
      setError('Login failed. Please check your credentials and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box sx={styles.root}>
      <Paper elevation={0} sx={styles.card}>
        <Box sx={styles.logoContainer}>
          <MapIcon sx={styles.logoIcon} />
          <Typography variant="h5" sx={styles.title}>
            Map Platform
          </Typography>
          <Typography variant="body2" sx={styles.subtitle}>
            Sign in to access the interactive map
          </Typography>
        </Box>

        <Box component="form" onSubmit={handleSubmit} sx={styles.form} noValidate>
          <TextField
            label="Username"
            name="username"
            type="text"
            autoComplete="username"
            autoFocus
            fullWidth
            value={credentials.username}
            onChange={handleChange('username')}
            disabled={isSubmitting}
          />

          <TextField
            label="Password"
            name="password"
            type="password"
            autoComplete="current-password"
            fullWidth
            value={credentials.password}
            onChange={handleChange('password')}
            disabled={isSubmitting}
          />

          {error && (
            <Alert severity="error" sx={styles.errorAlert}>
              {error}
            </Alert>
          )}

          <Button
            type="submit"
            variant="contained"
            fullWidth
            disabled={isSubmitting}
            sx={styles.submitButton}
            startIcon={isSubmitting ? <CircularProgress size={18} color="inherit" /> : null}
          >
            {isSubmitting ? 'Signing in…' : 'Sign In'}
          </Button>
        </Box>

        <Typography sx={styles.demoHint}>
          Demo: enter any non-empty username and password
        </Typography>
      </Paper>
    </Box>
  );
};

export default Login;
