export type UploadStatus = 'idle' | 'uploading' | 'cropping' | 're-uploading' | 'submitting';

export interface UseImageUploadReturn {
  status: UploadStatus;
  s3Url: string | null;
  upload: (file: File) => void;
  reUpload: (blob: Blob) => void;
  submit: (zone: string, imageType: string, onSuccess?: () => void) => void;
  /** Clears the uploaded image. Keeps zone/imageType as user preferences. */
  reset: () => void;
}
