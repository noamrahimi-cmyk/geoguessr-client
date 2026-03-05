import type { Coordinates } from '@/interfaces';

export interface CoordinateSearchBarProps {
  onSearch: (coordinates: Coordinates) => void;
}
