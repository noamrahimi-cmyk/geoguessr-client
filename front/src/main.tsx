// React
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// React Router
import { BrowserRouter } from 'react-router-dom';

// TanStack
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

// MUI
import { ThemeProvider } from '@mui/material';

// MUI CSS
import CssBaseline from '@mui/material/CssBaseline';

// Leaflet CSS
import 'leaflet/dist/leaflet.css';
import 'leaflet-draw/dist/leaflet.draw.css';
import './leaflet.config'; // Fix Leaflet default icon paths for Vite bundler

// Contexts
import { AuthProvider } from '@/contexts';

// Theme
import { theme } from '@/theme';

// Local Pages
import { App } from './App';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
    },
  },
});

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Root element not found');

createRoot(rootElement).render(
  <StrictMode>
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <AuthProvider>
            <App />
          </AuthProvider>
        </ThemeProvider>
        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
    </BrowserRouter>
  </StrictMode>,
);
