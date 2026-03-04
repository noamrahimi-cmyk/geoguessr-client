import { useCallback, useState } from 'react';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import LogoutIcon from '@mui/icons-material/Logout';

import { useAuth } from '@/hooks';
import type { Coordinates, DrawingTool } from '@/interfaces';

import { CoordinateSearchBar } from './components/CoordinateSearchBar';
import { DrawingToolbar } from './components/DrawingToolbar';
import { MapView } from './components/MapView';
import { useMapUrlSync } from './components/MapView/hooks';
import { mapPageStyles as styles } from './MapPage.style';

/**
 * Main map page.
 * Orchestrates the full-screen map, overlay controls, and global page state.
 * Map position, zoom, and active tool are all synced with the URL.
 */
const MapPage = () => {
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

  const activeToolLabel: Record<Exclude<DrawingTool, 'none'>, string> = {
    radius: 'Drawing radius — click and drag on the map. Press Esc or click the tool to cancel.',
    polygon: 'Drawing polygon — click to add points, double-click to finish.',
  };

  return (
    <Box sx={styles.root}>
      {/* Full-screen map */}
      <Box sx={styles.mapWrapper}>
        <MapView flyToTarget={flyToTarget} />
      </Box>

      {/* Coordinate search bar — top center */}
      <CoordinateSearchBar onSearch={handleSearch} />

      {/* Drawing toolbar — left center */}
      <DrawingToolbar activeTool={mapState.tool} onToolChange={handleToolChange} />

      {/* Logout button — top right */}
      <Tooltip title="Sign out" placement="left">
        <IconButton onClick={logout} sx={styles.userMenuButton} aria-label="sign out">
          <LogoutIcon fontSize="small" />
        </IconButton>
      </Tooltip>

      {/* Active tool hint banner — bottom center */}
      {mapState.tool !== 'none' && (
        <Box sx={styles.activeToolChip} onClick={handleCancelTool} role="button" tabIndex={0}>
          <Typography variant="caption" component="span">
            {activeToolLabel[mapState.tool]} &nbsp;✕ Cancel
          </Typography>
        </Box>
      )}
    </Box>
  );
};

export default MapPage;
