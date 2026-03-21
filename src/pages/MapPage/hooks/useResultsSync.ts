// React
import { useEffect, useState } from 'react';

// React Router
import { useSearchParams } from 'react-router-dom';

// Services
import { uploadService } from '@/services/upload.service';

// Utils
import { coordsMatch } from '@/utils';

// Interfaces
import { ResultItem } from '@/interfaces';

// Constants
import { QUERY_PARAMS } from '@/constants';

export const useResultsSync = (mapLat: number, mapLng: number) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [results, setResults] = useState<ResultItem[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedResult, setSelectedResult] = useState<ResultItem | null>(null);

  // On mount: if URL is in results-viewing mode, auto-fetch using the stored upload params
  useEffect(() => {
    const isResults = searchParams.get(QUERY_PARAMS.RESULTS.IS_RESULTS) === 'true';
    if (!isResults) return;

    const imageUrl = searchParams.get(QUERY_PARAMS.UPLOAD.IMAGE_URL);
    const zone = searchParams.get(QUERY_PARAMS.UPLOAD.ZONE) ?? 'A';
    const imageType = searchParams.get(QUERY_PARAMS.UPLOAD.IMAGE_TYPE) ?? 'Example A';
    if (!imageUrl) return;

    setIsLoading(true);
    uploadService
      .submit(imageUrl, zone, imageType)
      .then((data) => {
        setResults(data);
        setIsLoading(false);
      })
      .catch(() => setIsLoading(false));
  }, []); // intentionally runs once on mount only

  // When results or map position changes, find the matching selected result by coordinates
  useEffect(() => {
    if (!results) return;

    const match = results.find(
      (r) =>
        coordsMatch(parseFloat(r.coordinates[0]), mapLat) &&
        coordsMatch(parseFloat(r.coordinates[1]), mapLng),
    );
    setSelectedResult(match ?? null);
  }, [results, mapLat, mapLng]);

  /**
   * Called after submit succeeds.
   * Sets isResults=true, re-sets imageUrl (reset() deleted it), and closes the upload modal
   * — all in one setSearchParams call to avoid race conditions.
   */
  const openDrawer = (data: ResultItem[], s3Url: string) => {
    setResults(data);
    setSelectedResult(null);
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set(QUERY_PARAMS.RESULTS.IS_RESULTS, 'true');
      next.set(QUERY_PARAMS.UPLOAD.IMAGE_URL, s3Url); // re-add after reset() cleared it
      next.delete(QUERY_PARAMS.UPLOAD.MODAL); // close upload modal
      return next;
    });
  };

  const closeDrawer = () => {
    setResults(null);
    setSelectedResult(null);
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.delete(QUERY_PARAMS.RESULTS.IS_RESULTS);
      next.delete(QUERY_PARAMS.UPLOAD.IMAGE_URL);
      next.delete(QUERY_PARAMS.UPLOAD.ZONE);
      next.delete(QUERY_PARAMS.UPLOAD.IMAGE_TYPE);
      return next;
    });
  };

  const selectResult = (item: ResultItem) => {
    setSelectedResult(item);
  };

  const drawerOpen = results !== null || isLoading;

  return { results, isLoading, drawerOpen, selectedResult, openDrawer, closeDrawer, selectResult };
};
