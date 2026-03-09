// React
import { useState } from 'react';

// React Router
import { useLocation, useNavigate } from 'react-router-dom';

// MUI
import { TextField } from '@mui/material';

// Hooks
import { useAuth } from '@/hooks';

// Interfaces
import { LoginCredentials } from '@/interfaces';

// Constants
import { ROUTES } from '@/constants';

// Local Styles
import {
  Card,
  DemoHint,
  ErrorAlert,
  Form,
  LogoContainer,
  LogoIcon,
  Root,
  Subtitle,
  SubmitButton,
  Title,
} from './Login.style';

export const Login = () => {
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

  const handleChange =
    (field: keyof LoginCredentials) => (event: React.ChangeEvent<HTMLInputElement>) => {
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
    <Root>
      <Card elevation={0}>
        <LogoContainer>
          <LogoIcon />
          <Title variant="h5">Map Platform</Title>
          <Subtitle variant="body2">Sign in to access the interactive map</Subtitle>
        </LogoContainer>

        <Form onSubmit={handleSubmit} noValidate>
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

          {error && <ErrorAlert severity="error">{error}</ErrorAlert>}

          <SubmitButton type="submit" variant="contained" fullWidth disabled={isSubmitting}>
            {isSubmitting ? 'Signing in…' : 'Sign In'}
          </SubmitButton>
        </Form>

        <DemoHint variant="body2">Demo: enter any non-empty username and password</DemoHint>
      </Card>
    </Root>
  );
};
