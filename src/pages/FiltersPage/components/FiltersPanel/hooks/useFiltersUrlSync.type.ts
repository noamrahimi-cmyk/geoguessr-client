// Interfaces
import { FiltersPanelFilters } from '@/interfaces';

export type UseFiltersUrlSyncReturn = {
  filters: FiltersPanelFilters;
  setStarCount: (values: number[]) => void;
  setImageType: (values: string[]) => void;
  setZone: (values: string[]) => void;
  setImageDateFrom: (value: string | null) => void;
  setImageDateTo: (value: string | null) => void;
  setAddDateFrom: (value: string | null) => void;
  setAddDateTo: (value: string | null) => void;
  clearAllFilters: () => void;
};
