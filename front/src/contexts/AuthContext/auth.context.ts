// React
import { createContext } from 'react';

// Interfaces
import { AuthContextValue } from '@/interfaces';

export const AuthContext = createContext<AuthContextValue | null>(null);
