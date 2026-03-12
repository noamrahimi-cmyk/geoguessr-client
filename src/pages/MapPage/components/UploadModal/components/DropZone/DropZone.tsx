// React Dropzone
import { useDropzone } from 'react-dropzone';

// MUI
import { CircularProgress, Typography } from '@mui/material';

// MUI Icons
import { CloudUpload as CloudUploadIcon } from '@mui/icons-material';

// Local Styles
import { DropArea } from './DropZone.style';

// Types
import { DropZoneProps } from './DropZone.type';

export const DropZone = ({ onFileDrop, isLoading }: DropZoneProps) => {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { 'image/*': [] },
    multiple: false,
    disabled: isLoading,
    onDrop: (accepted) => {
      accepted.length && onFileDrop(accepted[0]);
    },
  });

  return (
    <DropArea {...getRootProps()} isDragActive={isDragActive} isLoading={isLoading}>
      <input {...getInputProps()} />

      {isLoading ? (
        <>
          <CircularProgress size={40} />
          <Typography variant="body2" color="text.secondary">
            Uploading…
          </Typography>
        </>
      ) : (
        <>
          <CloudUploadIcon sx={{ fontSize: 48, color: isDragActive ? 'primary.main' : 'text.disabled' }} />
          <Typography variant="body1" fontWeight={500} color={isDragActive ? 'primary' : 'text.primary'}>
            {isDragActive ? 'Drop it here' : 'Drag & drop an image here'}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            or click to browse files
          </Typography>
        </>
      )}
    </DropArea>
  );
};
