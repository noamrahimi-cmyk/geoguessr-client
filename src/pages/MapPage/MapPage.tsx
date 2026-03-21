// React
import { useState } from 'react';

// MUI
import { Tooltip } from '@mui/material';

// MUI Icons
import { Logout as LogoutIcon } from '@mui/icons-material';

// Hooks
import { useAuth } from '@/hooks';

// Local Components
import { CoordinateSearchBar, DrawingToolbar, MapView, useMapUrlSync } from './components';

// Interfaces
import { Coordinates, DrawingTool } from '@/interfaces';

// Local Constants
import { ACTIVE_TOOL_LABELS } from './constants';

// Local Styles
import { ActiveToolChip, ActiveToolText, MapWrapper, Root, UserMenuButton } from './MapPage.style';

/**
 * Main map page.
 * Orchestrates the full-screen map, overlay controls, and global page state.
 * Map position, zoom, and active tool are all synced with the URL.
 */
export const MapPage = () => {
  const { logout } = useAuth();
  const { mapState, setActiveTool } = useMapUrlSync();
  const [searchTarget, setSearchTarget] = useState<Coordinates | null>(null);

  const handleSearch = (coordinates: Coordinates) => {
    setSearchTarget(coordinates);
  };

  const handleToolChange = (tool: DrawingTool) => {
    setActiveTool(tool);
  };

  const handleCancelTool = () => {
    setActiveTool('none');
  };

  return (
    <Root>
      <MapWrapper>
        <MapView searchTarget={searchTarget} />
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
