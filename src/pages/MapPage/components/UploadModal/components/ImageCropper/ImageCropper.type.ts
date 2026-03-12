export type CropperMode = 'view' | 'crop' | 'rotate';

export interface ImageCropperProps {
  imageSrc: string;
  isLoading: boolean;
  onApprove: (blob: Blob) => void;
  onDelete: () => void;
}
