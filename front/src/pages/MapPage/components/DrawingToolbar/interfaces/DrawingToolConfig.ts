// React
import { ReactNode } from 'react';

export interface DrawingToolConfig {
  id: 'radius' | 'polygon';
  label: string;
  shortcut: string;
  icon: ReactNode;
}
