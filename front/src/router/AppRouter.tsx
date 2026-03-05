import { Navigate, Route, Routes } from 'react-router-dom';

import { Login, MapPage } from '@/pages';
import { ProtectedRoute } from '@/components';
import { ROUTES } from '@/constants';

export const AppRouter = () => (
  <Routes>
    {/* Public routes */}
    <Route path={ROUTES.LOGIN} element={<Login />} />

    {/* Protected routes */}
    <Route element={<ProtectedRoute />}>
      <Route path={ROUTES.MAP} element={<MapPage />} />
    </Route>

    {/* Fallback */}
    <Route path={ROUTES.ROOT} element={<Navigate to={ROUTES.MAP} replace />} />
    <Route path="*" element={<Navigate to={ROUTES.MAP} replace />} />
  </Routes>
);
