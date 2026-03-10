// React
import { useContext } from 'react';

// Contexts
import { AuthContext } from '@/contexts';

// Interfaces
import { AuthContextValue } from '@/interfaces';

/**
 * Hook to access the authentication context.
 * Must be used within an AuthProvider.
 */
export const useAuth = (): AuthContextValue => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
