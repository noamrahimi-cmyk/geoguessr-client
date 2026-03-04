import { Navigate, Route, Routes } from 'react-router-dom';

import { ProtectedRoute } from '@/components';
import { ROUTES } from '@/constants';
import { Login } from '@/pages/Login';
import { MapPage } from '@/pages/MapPage';

const AppRouter = () => {
  return (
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
};

export default AppRouter;
