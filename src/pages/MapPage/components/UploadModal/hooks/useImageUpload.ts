// React
import { useState } from 'react';

// React Router
import { useSearchParams } from 'react-router-dom';

// React Query
import { useMutation } from '@tanstack/react-query';

// Hooks
import { useLogger } from '@/hooks';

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
  const { log } = useLogger();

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
      log('upload', JSON.stringify({ url }), 'received');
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
    log(
      'upload',
      JSON.stringify({
        message: 'upload file',
        fileName: file.name,
        sizeKB: `${(file.size / 1024).toFixed(1)} KB`,
      }),
      'sending',
    );
    setStatus('uploading');
    runUpload({ file });
  };

  const reUpload = (blob: Blob) => {
    log(
      'upload',
      JSON.stringify({
        message: 're-upload blob',
        fileName: 'cropped-image.jpg',
        sizeKB: `${(blob.size / 1024).toFixed(1)} KB`,
      }),
      'sending',
    );
    setStatus('re-uploading');
    runUpload({ file: blob });
  };

  const submit = (
    zone: string,
    imageType: string,
    onSuccess?: (results: ResultItem[], s3Url: string) => void,
  ) => {
    log('submit', JSON.stringify({ s3Url, zone, imageType }), 'sending');
    setStatus('submitting');
    const capturedS3Url = s3Url!; // capture before reset() clears it
    runSubmit(
      { zone, imageType },
      {
        onSuccess: (data) => {
          log('submit', JSON.stringify(`received ${data.length} results`), 'received');
          reset();
          onSuccess?.(data, capturedS3Url);
        },
      },
    );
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
