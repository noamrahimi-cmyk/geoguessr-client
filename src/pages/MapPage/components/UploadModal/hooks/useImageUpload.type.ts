// Interfaces
import { ResultItem } from '@/interfaces';

export type UploadStatus = 'idle' | 'uploading' | 'cropping' | 're-uploading' | 'submitting';

export interface UseImageUploadReturn {
  status: UploadStatus;
  s3Url: string | null;
  upload: (file: File) => void;
  reUpload: (blob: Blob) => void;
  submit: (zone: string, imageType: string, onSuccess?: (results: ResultItem[], s3Url: string) => void) => void;
  /** Clears the uploaded image. Keeps zone/imageType as user preferences. */
  reset: () => void;
}
