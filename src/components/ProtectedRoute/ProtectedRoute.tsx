// React Router
import { Navigate, Outlet, useLocation } from 'react-router-dom';

// MUI
import { Box, CircularProgress } from '@mui/material';

// Hooks
import { useAuth } from '@/hooks';

// Constants
import { ROUTES } from '@/constants';

/**
 * Protects routes from unauthenticated access.
 * Shows a loading indicator while the auth state is being restored from storage.
 * Redirects to login and preserves the intended destination for post-login redirect.
 */
export const ProtectedRoute = () => {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <Box
        sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />;
  }

  return <Outlet />;
};
