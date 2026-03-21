// Interfaces
import { ResultItem } from '@/interfaces';

export interface UploadModalProps {
  initialFile?: File | null;
  onInitialFileConsumed?: () => void;
  onResults?: (results: ResultItem[], s3Url: string) => void;
}
