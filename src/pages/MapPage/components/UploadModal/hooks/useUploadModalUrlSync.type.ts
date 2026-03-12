// Types
import { ImageType, Zone } from '../UploadModal.type';

export interface UseUploadModalUrlSyncReturn {
  uploadOpen: boolean;
  zone: Zone | undefined;
  imageType: ImageType | undefined;
  openModal: () => void;
  closeModal: () => void;
  setZone: (zone: Zone) => void;
  setImageType: (imageType: ImageType) => void;
}
