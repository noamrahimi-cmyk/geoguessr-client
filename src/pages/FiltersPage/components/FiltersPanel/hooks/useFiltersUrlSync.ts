// React Router
import { useSearchParams } from 'react-router-dom';

// Constants
import { QUERY_PARAMS, STAR_OPTIONS, IMAGE_TYPE_OPTIONS, ZONE_OPTIONS } from '@/constants';

// Interfaces
import { FiltersPanelFilters } from '@/interfaces';

// Types
import { UseFiltersUrlSyncReturn } from './useFiltersUrlSync.type';

/**
 * Distinguishes absent param (null → default all-selected) from explicit empty string
 * ('' → user deselected all). This matters because filter params are always written
 * to the URL on the /filters route — absence only occurs when navigating directly.
 */
const parseStarCount = (raw: string | null): number[] => {
  if (raw === null) return [...STAR_OPTIONS];
  if (raw === '') return [];
  return raw
    .split(',')
    .map(Number)
    .filter((n) => STAR_OPTIONS.includes(n));
};

const parseStringFilter = (raw: string | null, defaults: string[]): string[] => {
  if (raw === null) return [...defaults];
  if (raw === '') return [];
  return raw.split(',').filter((v) => defaults.includes(v));
};

/**
 * Syncs all filter state (star count, image type, zone, date ranges) with URL search params.
 *
 * On the /filters route, multi-select params are always present in the URL.
 * - Absent param (null): defaults to all options selected — handles direct URL navigation.
 * - Empty string (''): user explicitly deselected all options.
 *
 * Setters always write the param (never delete), preserving the explicit state.
 * clearAllFilters resets multi-selects to defaults and removes date params.
 */
export const useFiltersUrlSync = (): UseFiltersUrlSyncReturn => {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters: FiltersPanelFilters = {
    starCount: parseStarCount(searchParams.get(QUERY_PARAMS.FILTERS.STAR_COUNT)),
    imageType: parseStringFilter(
      searchParams.get(QUERY_PARAMS.FILTERS.IMAGE_TYPE),
      IMAGE_TYPE_OPTIONS,
    ),
    zone: parseStringFilter(searchParams.get(QUERY_PARAMS.FILTERS.ZONE), ZONE_OPTIONS),
    imageDateFrom: searchParams.get(QUERY_PARAMS.FILTERS.IMAGE_DATE_FROM),
    imageDateTo: searchParams.get(QUERY_PARAMS.FILTERS.IMAGE_DATE_TO),
    addDateFrom: searchParams.get(QUERY_PARAMS.FILTERS.ADD_DATE_FROM),
    addDateTo: searchParams.get(QUERY_PARAMS.FILTERS.ADD_DATE_TO),
  };

  const setStarCount = (values: number[]) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set(QUERY_PARAMS.FILTERS.STAR_COUNT, values.join(','));
      return next;
    });
  };

  const setImageType = (values: string[]) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set(QUERY_PARAMS.FILTERS.IMAGE_TYPE, values.join(','));
      return next;
    });
  };

  const setZone = (values: string[]) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set(QUERY_PARAMS.FILTERS.ZONE, values.join(','));
      return next;
    });
  };

  const setImageDateFrom = (value: string | null) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (value) next.set(QUERY_PARAMS.FILTERS.IMAGE_DATE_FROM, value);
      else next.delete(QUERY_PARAMS.FILTERS.IMAGE_DATE_FROM);
      return next;
    });
  };

  const setImageDateTo = (value: string | null) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (value) next.set(QUERY_PARAMS.FILTERS.IMAGE_DATE_TO, value);
      else next.delete(QUERY_PARAMS.FILTERS.IMAGE_DATE_TO);
      return next;
    });
  };

  const setAddDateFrom = (value: string | null) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (value) next.set(QUERY_PARAMS.FILTERS.ADD_DATE_FROM, value);
      else next.delete(QUERY_PARAMS.FILTERS.ADD_DATE_FROM);
      return next;
    });
  };

  const setAddDateTo = (value: string | null) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (value) next.set(QUERY_PARAMS.FILTERS.ADD_DATE_TO, value);
      else next.delete(QUERY_PARAMS.FILTERS.ADD_DATE_TO);
      return next;
    });
  };

  const clearAllFilters = () => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set(QUERY_PARAMS.FILTERS.STAR_COUNT, '');
      next.set(QUERY_PARAMS.FILTERS.IMAGE_TYPE, '');
      next.set(QUERY_PARAMS.FILTERS.ZONE, '');
      next.delete(QUERY_PARAMS.FILTERS.IMAGE_DATE_FROM);
      next.delete(QUERY_PARAMS.FILTERS.IMAGE_DATE_TO);
      next.delete(QUERY_PARAMS.FILTERS.ADD_DATE_FROM);
      next.delete(QUERY_PARAMS.FILTERS.ADD_DATE_TO);
      return next;
    });
  };

  return {
    filters,
    setStarCount,
    setImageType,
    setZone,
    setImageDateFrom,
    setImageDateTo,
    setAddDateFrom,
    setAddDateTo,
    clearAllFilters,
  };
};
