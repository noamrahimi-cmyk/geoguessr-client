// Interfaces
import { Coordinates } from '@/interfaces';

export interface CoordinateParseProps {
  (input: string): Coordinates | null;
}
