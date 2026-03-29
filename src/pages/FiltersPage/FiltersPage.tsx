// React Router
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom';

// MUI
import { Tooltip } from '@mui/material';

// MUI Icons
import { Logout as LogoutIcon } from '@mui/icons-material';

// Hooks
import { useAuth } from '@/hooks';

// Constants
import { QUERY_PARAMS, ROUTES } from '@/constants';

// Utils
import { parseMapUrlState, parseShapeFromUrl } from '@/utils';

// Local Components
import { MapView } from '../MapPage/components';
import { FiltersPanel } from './components';

// Local Styles
import { MapWrapper, Root, UserMenuButton } from './FiltersPage.style';

/**
 * Filters page — shown after drawing a shape on the map.
 * Displays the map with the active shape and the FiltersPanel on the right.
 * All state (shape + filters + map position) is URL-driven.
 */
export const FiltersPage = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const shape = parseShapeFromUrl(searchParams);
  const mapState = parseMapUrlState(searchParams);

  if (!shape) {
    return <Navigate to={ROUTES.MAP} replace />;
  }

  const handleCancel = () => {
    const params = new URLSearchParams();
    params.set(QUERY_PARAMS.MAP.LAT, String(mapState.lat));
    params.set(QUERY_PARAMS.MAP.LNG, String(mapState.lng));
    params.set(QUERY_PARAMS.MAP.ZOOM, String(mapState.zoom));
    params.set(QUERY_PARAMS.MAP.TOOL, 'none');
    navigate(`${ROUTES.MAP}?${params.toString()}`);
  };

  return (
    <Root>
      <MapWrapper>
        <MapView searchTarget={null} selectedResult={null} onShapeCreated={() => {}} />
      </MapWrapper>

      <Tooltip title="Sign out" placement="left">
        <UserMenuButton onClick={logout} aria-label="sign out">
          <LogoutIcon fontSize="small" />
        </UserMenuButton>
      </Tooltip>

      <FiltersPanel shape={shape} onCancel={handleCancel} />
    </Root>
  );
};
