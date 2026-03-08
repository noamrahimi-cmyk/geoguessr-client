import { createContext } from 'react';

import { AuthContextValue } from '@/interfaces';

export const AuthContext = createContext<AuthContextValue | null>(null);
