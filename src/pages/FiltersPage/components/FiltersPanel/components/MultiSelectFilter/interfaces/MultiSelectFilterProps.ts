// React
import { ReactNode } from 'react';

export interface MultiSelectFilterProps<T extends string | number> {
  label: string;
  options: readonly T[];
  selected: T[];
  onChange: (selected: T[]) => void;
  renderOption?: (option: T) => ReactNode;
}
