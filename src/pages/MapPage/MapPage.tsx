// React
import { useCallback, useState } from 'react';

// MUI
import { Tooltip } from '@mui/material';

// MUI Icons
import { Logout as LogoutIcon } from '@mui/icons-material';
import { AddPhotoAlternate as PhotoIcon, FolderOpen as FolderOpenIcon } from '@mui/icons-material';


// Hooks
import { useAuth } from '@/hooks';

// Local Components
import {
  BrowseFilesModal,
  CoordinateSearchBar,
  DrawingToolbar,
  MapView,
  UploadModal,
  useBrowseFilesUrlSync,
  useMapUrlSync,
  useUploadModalUrlSync,
} from './components';

// Interfaces
import { Coordinates, DrawingTool } from '@/interfaces';

// Local Constants
import { ACTIVE_TOOL_LABELS } from './constants';

// Local Styles
import {
  ActiveToolChip,
  ActiveToolText,
  BrowseButtonRoot,
  MapWrapper,
  Root,
  TopRightButtons,
  UploadButtonRoot,
  UserMenuButton,
} from './MapPage.style';

/**
 * Main map page.
 * Orchestrates the full-screen map, overlay controls, and global page state.
 * Map position, zoom, active tool, and upload modal state are all synced with the URL.
 */
export const MapPage = () => {
  const { logout } = useAuth();
  const { mapState, setActiveTool } = useMapUrlSync();
  const { openModal } = useUploadModalUrlSync();
  const { openModal: openBrowseModal } = useBrowseFilesUrlSync();
  const [searchTarget, setSearchTarget] = useState<Coordinates | null>(null);
  const [pendingBrowseFile, setPendingBrowseFile] = useState<File | null>(null);

  const handleSearch = useCallback((coordinates: Coordinates) => {
    setSearchTarget(coordinates);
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
        <MapView searchTarget={searchTarget} />
      </MapWrapper>

      <CoordinateSearchBar onSearch={handleSearch} />

      <DrawingToolbar activeTool={mapState.tool} onToolChange={handleToolChange} />

      <TopRightButtons>
        <BrowseButtonRoot onClick={openBrowseModal} startIcon={<FolderOpenIcon />} aria-label="browse files">
          Browse Files
        </BrowseButtonRoot>
        <UploadButtonRoot onClick={openModal} startIcon={<PhotoIcon />} aria-label="upload file">
          Upload File
        </UploadButtonRoot>
      </TopRightButtons>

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

      <BrowseFilesModal
        onFileSelect={(file) => {
          setPendingBrowseFile(file);
          openModal();
        }}
      />

      <UploadModal
        initialFile={pendingBrowseFile}
        onInitialFileConsumed={() => setPendingBrowseFile(null)}
      />
    </Root>
  );
};
