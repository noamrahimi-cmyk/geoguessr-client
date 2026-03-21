// React
import { useState } from 'react';

// React Router
import { useSearchParams } from 'react-router-dom';

// React Query
import { useMutation } from '@tanstack/react-query';

// Services
import { uploadService } from '@/services/upload.service';

// Interfaces
import { ResultItem } from '@/interfaces';

// Constants
import { QUERY_PARAMS } from '@/constants';

// Types
import { UploadStatus, UseImageUploadReturn } from './useImageUpload.type';

export const useImageUpload = (): UseImageUploadReturn => {
  const [searchParams, setSearchParams] = useSearchParams();

  // Initialise from URL so shared links restore the same image
  const urlImageUrl = searchParams.get(QUERY_PARAMS.UPLOAD.IMAGE_URL);
  const [s3Url, setS3Url] = useState<string | null>(urlImageUrl);
  const [status, setStatus] = useState<UploadStatus>(urlImageUrl ? 'cropping' : 'idle');

  const syncImageUrl = (url: string) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set(QUERY_PARAMS.UPLOAD.IMAGE_URL, url);
      return next;
    });
  };

  const { mutate: runUpload } = useMutation({
    mutationFn: ({ file }: { file: File | Blob }) => uploadService.upload(file),

    onSuccess: (url) => {
      setS3Url(url);
      setStatus('cropping');
      syncImageUrl(url);
    },

    onError: () => {
      setStatus('idle');
    },
  });

  const { mutate: runSubmit } = useMutation({
    mutationFn: ({ zone, imageType }: { zone: string; imageType: string }) =>
      uploadService.submit(s3Url!, zone, imageType),

    onError: () => {
      setStatus('cropping');
    },
  });

  const upload = (file: File) => {
    setStatus('uploading');
    runUpload({ file });
  };

  const reUpload = (blob: Blob) => {
    setStatus('re-uploading');
    runUpload({ file: blob });
  };

  const submit = (zone: string, imageType: string, onSuccess?: (results: ResultItem[], s3Url: string) => void) => {
    setStatus('submitting');
    const capturedS3Url = s3Url!; // capture before reset() clears it
    runSubmit({ zone, imageType }, {
      onSuccess: (data) => {
        reset();
        onSuccess?.(data, capturedS3Url);
      },
    });
  };

  const reset = () => {
    setStatus('idle');
    setS3Url(null);
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.delete(QUERY_PARAMS.UPLOAD.IMAGE_URL);
      // Keep uploadModal=true so the modal stays open after delete
      // Keep zone and imageType — they are user preferences
      return next;
    });
  };

  return { status, s3Url, upload, reUpload, submit, reset };
};
