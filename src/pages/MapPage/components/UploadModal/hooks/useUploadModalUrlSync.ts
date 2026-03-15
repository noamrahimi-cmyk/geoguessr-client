// React
import { useEffect } from 'react';

// React Router
import { useSearchParams } from 'react-router-dom';

// Constants
import { QUERY_PARAMS } from '@/constants';

// Types
import { ImageType, VALID_IMAGE_TYPES, VALID_ZONES, Zone, parseParam } from '../UploadModal.type';
import { UseUploadModalUrlSyncReturn } from './useUploadModalUrlSync.type';

export const useUploadModalUrlSync = (): UseUploadModalUrlSyncReturn => {
  const [searchParams, setSearchParams] = useSearchParams();

  const uploadOpen = searchParams.get(QUERY_PARAMS.UPLOAD.MODAL) === 'true';
  const zone = parseParam(searchParams.get(QUERY_PARAMS.UPLOAD.ZONE), VALID_ZONES);
  const imageType = parseParam(searchParams.get(QUERY_PARAMS.UPLOAD.IMAGE_TYPE), VALID_IMAGE_TYPES);

  // If a shared URL contains imageUrl (but no uploadModal), auto-open the modal once on mount
  // so user2 sees the same state as user1.
  // Skip if isResults=true — the imageUrl is being used to restore results, not the upload modal.
  useEffect(() => {
    if (
      searchParams.get(QUERY_PARAMS.UPLOAD.IMAGE_URL) &&
      searchParams.get(QUERY_PARAMS.UPLOAD.MODAL) !== 'true' &&
      searchParams.get(QUERY_PARAMS.RESULTS.IS_RESULTS) !== 'true'
    ) {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          next.set(QUERY_PARAMS.UPLOAD.MODAL, 'true');
          return next;
        },
        { replace: true },
      );
    }
  }, []);

  const openModal = () => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set(QUERY_PARAMS.UPLOAD.MODAL, 'true');
      !next.get(QUERY_PARAMS.UPLOAD.ZONE) && next.set(QUERY_PARAMS.UPLOAD.ZONE, 'A');
      !next.get(QUERY_PARAMS.UPLOAD.IMAGE_TYPE) && next.set(QUERY_PARAMS.UPLOAD.IMAGE_TYPE, 'Example A');
      return next;
    });
  };

  const closeModal = () => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.delete(QUERY_PARAMS.UPLOAD.MODAL);
      next.delete(QUERY_PARAMS.UPLOAD.ZONE);
      next.delete(QUERY_PARAMS.UPLOAD.IMAGE_TYPE);
      next.delete(QUERY_PARAMS.UPLOAD.IMAGE_URL);
      return next;
    });
  };

  const setZone = (v: Zone) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set(QUERY_PARAMS.UPLOAD.ZONE, v);
      return next;
    });
  };

  const setImageType = (v: ImageType) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set(QUERY_PARAMS.UPLOAD.IMAGE_TYPE, v);
      return next;
    });
  };

  return { uploadOpen, zone, imageType, openModal, closeModal, setZone, setImageType };
};
