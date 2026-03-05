import { useCallback, useState } from 'react';
import Tooltip from '@mui/material/Tooltip';
import LogoutIcon from '@mui/icons-material/Logout';

import { useAuth } from '@/hooks';
import type { Coordinates, DrawingTool } from '@/interfaces';

import { ACTIVE_TOOL_LABELS } from './constants';
import { CoordinateSearchBar } from './components/CoordinateSearchBar';
import { DrawingToolbar } from './components/DrawingToolbar';
import { MapView } from './components/MapView';
import { useMapUrlSync } from './components/MapView/hooks';
import { ActiveToolChip, ActiveToolText, MapWrapper, Root, UserMenuButton } from './MapPage.style';

/**
 * Main map page.
 * Orchestrates the full-screen map, overlay controls, and global page state.
 * Map position, zoom, and active tool are all synced with the URL.
 */
export const MapPage = () => {
  const { logout } = useAuth();
  const { mapState, setActiveTool } = useMapUrlSync();
  const [flyToTarget, setFlyToTarget] = useState<Coordinates | null>(null);

  const handleSearch = useCallback((coordinates: Coordinates) => {
    setFlyToTarget(coordinates);
  }, []);

  const handleToolChange = useCallback(
    (tool: DrawingTool) => {
      setActiveTool(tool);
    },
    [setActiveTool],
  );

  const handleCancelTool = useCallback(() => {
    setActiveTool('none');
  }, [setActiveTool]);

  return (
    <Root>
      <MapWrapper>
        <MapView flyToTarget={flyToTarget} />
      </MapWrapper>

      <CoordinateSearchBar onSearch={handleSearch} />

      <DrawingToolbar activeTool={mapState.tool} onToolChange={handleToolChange} />

      <Tooltip title="Sign out" placement="left">
        <UserMenuButton onClick={logout} aria-label="sign out">
          <LogoutIcon fontSize="small" />
        </UserMenuButton>
      </Tooltip>

      {mapState.tool !== 'none' && (
        <ActiveToolChip onClick={handleCancelTool} role="button" tabIndex={0}>
          <ActiveToolText variant="caption">
            {ACTIVE_TOOL_LABELS[mapState.tool]} &nbsp;✕ Cancel
          </ActiveToolText>
        </ActiveToolChip>
      )}
    </Root>
  );
};
