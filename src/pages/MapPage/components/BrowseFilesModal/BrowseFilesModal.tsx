// React
import { useCallback, useEffect, useMemo, useState } from 'react';

// MUI
import {
  Box,
  CircularProgress,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  ThemeProvider,
  Typography,
} from '@mui/material';

// MUI Icons
import { Close as CloseIcon, Search as SearchIcon } from '@mui/icons-material';

// EXIF
import exifr from 'exifr';

// Theme
import { darkTheme } from '@/theme/theme';

// Local
import { ThumbnailCard, ThumbnailGrid, ThumbnailImage, ThumbnailInfo } from './BrowseFilesModal.style';
import { AssetFile, BrowseFilesModalProps } from './BrowseFilesModal.type';
import { useBrowseFilesUrlSync } from './hooks/useBrowseFilesUrlSync';
import { getAssetImageEntries } from './utils/assetImages';

export const BrowseFilesModal = ({ onFileSelect }: BrowseFilesModalProps) => {
  const { browseOpen, nameFilter, dates, closeModal, setNameFilter, setDates } = useBrowseFilesUrlSync();
  const [files, setFiles] = useState<AssetFile[]>([]);
  const [loading, setLoading] = useState(false);
  const [selecting, setSelecting] = useState<string | null>(null);

  useEffect(() => {
    if (!browseOpen) return;
    setLoading(true);
    const entries = getAssetImageEntries();

    Promise.all(
      entries.map(async (entry) => {
        let date: Date | null = null;
        try {
          const exif = await exifr.parse(entry.url, ['DateTimeOriginal']);
          if (exif?.DateTimeOriginal) date = new Date(exif.DateTimeOriginal);
        } catch {
          // no EXIF — leave date null
        }
        return { ...entry, date };
      }),
    ).then((loaded) => {
      setFiles(loaded);
      setLoading(false);
    });
  }, [browseOpen]);

  const filtered = useMemo(() =>
    files.filter((f) => {
      if (nameFilter && !f.filename.toLowerCase().includes(nameFilter.toLowerCase())) return false;
      if (dates[0] && f.date && f.date < new Date(dates[0])) return false;
      if (dates[1] && f.date && f.date > new Date(dates[1] + 'T23:59:59')) return false;
      return true;
    }),
  [files, nameFilter, dates]);

  const handleSelect = useCallback(
    async (file: AssetFile) => {
      setSelecting(file.path);
      try {
        const response = await fetch(file.url);
        const blob = await response.blob();
        const fileObj = new File([blob], file.filename, { type: blob.type });
        onFileSelect(fileObj);
        closeModal();
      } finally {
        setSelecting(null);
      }
    },
    [onFileSelect, closeModal],
  );

  return (
    <ThemeProvider theme={darkTheme}>
      <Dialog
        open={browseOpen}
        onClose={closeModal}
        maxWidth="lg"
        fullWidth
        PaperProps={{ sx: { maxHeight: '85vh', bgcolor: '#0a0a14' } }}
      >
        <DialogTitle sx={{ py: 1.5 }}>
          <Stack direction="row" alignItems="center" justifyContent="space-between">
            <Typography variant="h6" fontWeight={600}>
              Browse Files
            </Typography>
            <IconButton onClick={closeModal} size="small" aria-label="close">
              <CloseIcon />
            </IconButton>
          </Stack>
        </DialogTitle>

        <Divider />

        <Box sx={{ px: 2, py: 1.5 }}>
          <Stack direction="row" gap={2}>
            <TextField
              size="small"
              placeholder="Filter by name…"
              value={nameFilter}
              onChange={(e) => setNameFilter(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" />
                  </InputAdornment>
                ),
              }}
              sx={{ flex: 1 }}
            />
            <TextField
              size="small"
              label="From"
              type="date"
              value={dates[0]}
              onChange={(e) => setDates([e.target.value, dates[1]])}
              InputLabelProps={{ shrink: true }}
              sx={{ width: 160 }}
            />
            <TextField
              size="small"
              label="To"
              type="date"
              value={dates[1]}
              onChange={(e) => setDates([dates[0], e.target.value])}
              InputLabelProps={{ shrink: true }}
              sx={{ width: 160 }}
            />
          </Stack>
        </Box>

        <Divider />

        <DialogContent sx={{ minHeight: 300 }}>
          {loading ? (
            <Stack alignItems="center" justifyContent="center" height={300}>
              <CircularProgress />
            </Stack>
          ) : filtered.length === 0 ? (
            <Stack alignItems="center" justifyContent="center" height={300}>
              <Typography color="text.secondary">No files found</Typography>
            </Stack>
          ) : (
            <ThumbnailGrid>
              {filtered.map((file) => (
                <ThumbnailCard key={file.path} onClick={() => handleSelect(file)}>
                  {selecting === file.path ? (
                    <Stack
                      alignItems="center"
                      justifyContent="center"
                      sx={{ aspectRatio: '1', bgcolor: '#141424' }}
                    >
                      <CircularProgress size={24} />
                    </Stack>
                  ) : (
                    <ThumbnailImage src={file.url} alt={file.filename} loading="lazy" />
                  )}
                  <ThumbnailInfo>
                    <Typography variant="caption" noWrap display="block" title={file.filename}>
                      {file.filename}
                    </Typography>
                    <Typography variant="caption" color={file.date ? 'text.secondary' : 'error'} display="block">
                      {file.date ? file.date.toLocaleString() : 'No EXIF date'}
                    </Typography>
                  </ThumbnailInfo>
                </ThumbnailCard>
              ))}
            </ThumbnailGrid>
          )}
        </DialogContent>
      </Dialog>
    </ThemeProvider>
  );
};
