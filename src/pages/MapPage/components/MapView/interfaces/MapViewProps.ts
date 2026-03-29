// Interfaces
import { Coordinates, DrawnShapeUrl, ResultItem } from '@/interfaces';

export interface MapViewProps {
  searchTarget: Coordinates | null;
  selectedResult: ResultItem | null;
  onShapeCreated: (shape: DrawnShapeUrl) => void;
}
