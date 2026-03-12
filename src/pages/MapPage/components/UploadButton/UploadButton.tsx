// MUI Icons
import { AddPhotoAlternate as PhotoIcon } from '@mui/icons-material';

// Local Styles
import { UploadButtonRoot } from './UploadButton.style';

// Types
import { UploadButtonProps } from './UploadButton.type';

export const UploadButton = ({ onClick }: UploadButtonProps) => (
  <UploadButtonRoot onClick={onClick} startIcon={<PhotoIcon />} aria-label="upload file">
    Upload File
  </UploadButtonRoot>
);
