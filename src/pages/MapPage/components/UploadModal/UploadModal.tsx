// React
import { useCallback, useEffect } from 'react';

// MUI
import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  FormControl,
  FormControlLabel,
  FormLabel,
  IconButton,
  InputLabel,
  MenuItem,
  Radio,
  RadioGroup,
  Select,
  Stack,
  ThemeProvider,
  Typography,
} from '@mui/material';

// MUI Icons
import { Close as CloseIcon, CloudUpload as CloudUploadIcon } from '@mui/icons-material';

// Theme
import { darkTheme } from '@/theme/theme';

// Local Components
import { DropZone } from './components/DropZone';
import { ImageCropper } from './components/ImageCropper';

// Local Hooks
import { useImageUpload } from './hooks/useImageUpload';
import { useUploadModalUrlSync } from './hooks/useUploadModalUrlSync';

// Types
import { ImageType, Zone } from './UploadModal.type';

// Local Interfaces
import { UploadModalProps } from './interfaces';

export const UploadModal = ({ initialFile, onInitialFileConsumed, onResults }: UploadModalProps) => {
  const { uploadOpen, zone = 'A', imageType = 'Example A', closeModal, setZone, setImageType } =
    useUploadModalUrlSync();
  const { status, s3Url, upload, reUpload, submit, reset } = useImageUpload();

  useEffect(() => {
    if (initialFile && uploadOpen && status === 'idle') {
      upload(initialFile);
      onInitialFileConsumed?.();
    }
  }, [initialFile, uploadOpen]);

  const isUploading = status === 'uploading';
  const isCropping = status === 'cropping' || status === 're-uploading' || status === 'submitting';
  const isReUploading = status === 're-uploading';
  const isSubmitting = status === 'submitting';

  const handleFileDrop = useCallback((file: File) => upload(file), [upload]);
  const handleApprove = useCallback((blob: Blob) => reUpload(blob), [reUpload]);
  const handleSubmit = () =>
    // Note: do NOT call closeModal() here — onResults/openDrawer closes the modal
    // in one setSearchParams call to avoid race conditions with URL state.
    submit(zone, imageType, (results, s3Url) => {
      onResults?.(results, s3Url);
    });

  return (
    <ThemeProvider theme={darkTheme}>
      <Dialog
        open={uploadOpen}
        onClose={closeModal}
        maxWidth="md"
        fullWidth
        PaperProps={{ sx: { maxHeight: '90vh' } }}
      >
        <DialogTitle sx={{ py: 1.5 }}>
          <Stack direction="row" alignItems="center" justifyContent="space-between">
            <Typography variant="h6" fontWeight={600}>
              Upload File
            </Typography>
            <IconButton onClick={closeModal} size="small" aria-label="close">
              <CloseIcon />
            </IconButton>
          </Stack>
        </DialogTitle>

        <Divider />

        <DialogContent sx={{ py: 2 }}>
          <Stack gap={2}>
            {/* Zone (left) and Image Type (right) in opposite corners */}
            <Stack direction="row" alignItems="center" justifyContent="space-between">
              <FormControl size="small" sx={{ minWidth: 80 }}>
                <InputLabel sx={{ fontSize: '0.75rem' }}>Zone</InputLabel>
                <Select
                  value={zone}
                  label="Zone"
                  onChange={(e) => setZone(e.target.value as Zone)}
                  sx={{ fontSize: '0.8rem' }}
                >
                  {(['A', 'B', 'C', 'D'] as Zone[]).map((z) => (
                    <MenuItem key={z} value={z} sx={{ fontSize: '0.8rem' }}>
                      {z}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <FormControl>
                <FormLabel sx={{ fontSize: '0.65rem', mb: 0.25, color: 'text.secondary' }}>
                  Image Type
                </FormLabel>
                <RadioGroup
                  value={imageType}
                  onChange={(e) => setImageType(e.target.value as ImageType)}
                >
                  <FormControlLabel
                    value="Example A"
                    control={<Radio size="small" sx={{ p: 0.25 }} />}
                    label={<Typography variant="caption">Example A</Typography>}
                    sx={{ m: 0 }}
                  />
                  <FormControlLabel
                    value="Example B"
                    control={<Radio size="small" sx={{ p: 0.25 }} />}
                    label={<Typography variant="caption">Example B</Typography>}
                    sx={{ m: 0 }}
                  />
                </RadioGroup>
              </FormControl>
            </Stack>

            <Divider />

            <Box>
              {isCropping && s3Url ? (
                <Stack gap={1.5}>
                  <ImageCropper
                    key={s3Url}
                    imageSrc={s3Url}
                    isLoading={isReUploading}
                    onApprove={handleApprove}
                    onDelete={reset}
                  />
                  <Stack direction="row" justifyContent="flex-end">
                    <Button
                      variant="contained"
                      size="small"
                      startIcon={isSubmitting ? <CircularProgress size={14} color="inherit" /> : <CloudUploadIcon />}
                      disabled={isSubmitting || isReUploading}
                      onClick={handleSubmit}
                    >
                      Upload
                    </Button>
                  </Stack>
                </Stack>
              ) : (
                <DropZone onFileDrop={handleFileDrop} isLoading={isUploading} />
              )}
            </Box>
          </Stack>
        </DialogContent>
      </Dialog>
    </ThemeProvider>
  );
};
