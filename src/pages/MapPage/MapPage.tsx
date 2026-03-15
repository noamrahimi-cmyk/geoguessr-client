// React
import { useCallback, useState } from 'react';

// React Router
import { useSearchParams } from 'react-router-dom';

// MUI
import { Tooltip } from '@mui/material';

// MUI Icons
import { Logout as LogoutIcon } from '@mui/icons-material';
import { AddPhotoAlternate as PhotoIcon, FolderOpen as FolderOpenIcon } from '@mui/icons-material';

// Hooks
import { useAuth } from '@/hooks';

// Interfaces
import { Coordinates, DrawingTool, ResultItem } from '@/interfaces';

// Constants
import { QUERY_PARAMS } from '@/constants';

// Local Hooks
import { useResultsSync } from './hooks';

// Local Components
import {
  BrowseFilesModal,
  CoordinateSearchBar,
  DrawingToolbar,
  MapView,
  ResultsDrawer,
  UploadModal,
  useBrowseFilesUrlSync,
  useMapUrlSync,
  useUploadModalUrlSync,
} from './components';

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
 * Map position, zoom, active tool, upload modal state, and results drawer are all synced with the URL.
 */
export const MapPage = () => {
  const { logout } = useAuth();
  const { mapState, setActiveTool } = useMapUrlSync();
  const { openModal } = useUploadModalUrlSync();
  const { openModal: openBrowseModal } = useBrowseFilesUrlSync();
  const [, setSearchParams] = useSearchParams();
  const [searchTarget, setSearchTarget] = useState<Coordinates | null>(null);
  const [pendingBrowseFile, setPendingBrowseFile] = useState<File | null>(null);

  const { results, isLoading, drawerOpen, selectedResult, openDrawer, closeDrawer, selectResult } =
    useResultsSync(mapState.lat, mapState.lng);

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

  const handleResults = useCallback(
    (data: ResultItem[], s3Url: string) => {
      openDrawer(data, s3Url);
    },
    [openDrawer],
  );

  const handleResultItemClick = useCallback(
    (item: ResultItem) => {
      const lat = parseFloat(item.coordinates[0]);
      const lng = parseFloat(item.coordinates[1]);
      setSearchTarget({ lat, lng });
      selectResult(item);
    },
    [selectResult],
  );

  /**
   * Atomically closes the browse modal and opens the upload modal in one setSearchParams call.
   * Two separate calls (closeModal + openModal) both capture the same `prev` snapshot and the
   * second overwrites the first — so the transition must be a single update.
   */
  const handleBrowseFileSelect = useCallback(
    (file: File) => {
      setPendingBrowseFile(file);
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        next.delete(QUERY_PARAMS.BROWSE.MODAL);
        next.delete(QUERY_PARAMS.BROWSE.FILTER);
        next.delete(QUERY_PARAMS.BROWSE.FROM);
        next.delete(QUERY_PARAMS.BROWSE.TO);
        next.set(QUERY_PARAMS.UPLOAD.MODAL, 'true');
        !next.get(QUERY_PARAMS.UPLOAD.ZONE) && next.set(QUERY_PARAMS.UPLOAD.ZONE, 'A');
        !next.get(QUERY_PARAMS.UPLOAD.IMAGE_TYPE) && next.set(QUERY_PARAMS.UPLOAD.IMAGE_TYPE, 'Example A');
        return next;
      });
    },
    [setSearchParams],
  );

  return (
    <Root>
      <MapWrapper>
        <MapView searchTarget={searchTarget} selectedResult={selectedResult} />
      </MapWrapper>

      <CoordinateSearchBar onSearch={handleSearch} />

      <DrawingToolbar activeTool={mapState.tool} onToolChange={handleToolChange} />

      <TopRightButtons>
        <BrowseButtonRoot
          onClick={openBrowseModal}
          startIcon={<FolderOpenIcon />}
          aria-label="browse files"
          disabled={drawerOpen}
        >
          Browse Files
        </BrowseButtonRoot>
        <UploadButtonRoot
          onClick={openModal}
          startIcon={<PhotoIcon />}
          aria-label="upload file"
          disabled={drawerOpen}
        >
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

      <BrowseFilesModal onFileSelect={handleBrowseFileSelect} />

      <UploadModal
        initialFile={pendingBrowseFile}
        onInitialFileConsumed={() => setPendingBrowseFile(null)}
        onResults={handleResults}
      />

      {drawerOpen && (
        <ResultsDrawer
          results={results}
          isLoading={isLoading}
          onClose={closeDrawer}
          onItemClick={handleResultItemClick}
        />
      )}
    </Root>
  );
};
