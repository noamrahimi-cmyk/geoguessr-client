// Interfaces
import { ResultItem } from '@/interfaces';

export interface ResultsDrawerProps {
  results: ResultItem[] | null;
  isLoading: boolean;
  onClose: () => void;
  onItemClick: (item: ResultItem) => void;
}
