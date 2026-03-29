// Constants
import { QUERY_PARAMS } from '@/constants';

// Interfaces
import { DrawnShapeUrl } from '@/interfaces';

/**
 * Parses a DrawnShapeUrl from URL search params.
 * Returns null if the param is absent or cannot be parsed as valid JSON.
 */
export const parseShapeFromUrl = (searchParams: URLSearchParams): DrawnShapeUrl | null => {
  const raw = searchParams.get(QUERY_PARAMS.SHAPE.DATA);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as DrawnShapeUrl;
  } catch {
    return null;
  }
};
