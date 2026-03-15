// Interfaces
import { Coordinates, ResultItem } from '@/interfaces';

export interface MapViewProps {
  searchTarget: Coordinates | null;
  selectedResult: ResultItem | null;
}
