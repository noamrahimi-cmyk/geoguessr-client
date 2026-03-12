// React
import { useEffect } from 'react';

// React Router
import { useSearchParams } from 'react-router-dom';

// Types
import { ImageType, VALID_IMAGE_TYPES, VALID_ZONES, Zone, parseParam } from '../UploadModal.type';
import { UseUploadModalUrlSyncReturn } from './useUploadModalUrlSync.type';

export const useUploadModalUrlSync = (): UseUploadModalUrlSyncReturn => {
  const [searchParams, setSearchParams] = useSearchParams();

  const uploadOpen = searchParams.get('uploadModal') === 'true';
  const zone = parseParam(searchParams.get('zone'), VALID_ZONES);
  const imageType = parseParam(searchParams.get('imageType'), VALID_IMAGE_TYPES);

  // If a shared URL contains imageUrl (but no uploadModal), auto-open the modal once on mount
  // so user2 sees the same state as user1.
  useEffect(() => {
    if (searchParams.get('imageUrl') && searchParams.get('uploadModal') !== 'true') {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          next.set('uploadModal', 'true');
          return next;
        },
        { replace: true },
      );
    }
  }, []);

  const openModal = () => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set('uploadModal', 'true');
      !next.get('zone') && next.set('zone', 'A');
      !next.get('imageType') && next.set('imageType', 'Example A');
      return next;
    });
  };

  // Closing the modal keeps imageUrl in the URL for sharing.
  // The image is restored the next time the modal is opened.
  const closeModal = () => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.delete('uploadModal');
      return next;
    });
  };

  const setZone = (v: Zone) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set('zone', v);
      return next;
    });
  };

  const setImageType = (v: ImageType) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set('imageType', v);
      return next;
    });
  };

  return { uploadOpen, zone, imageType, openModal, closeModal, setZone, setImageType };
};
