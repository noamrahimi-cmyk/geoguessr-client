// Interfaces
import { DrawingTool, DrawnShapeUrl } from '@/interfaces';

export interface DrawingControlManagerProps {
  activeTool: DrawingTool;
  onDrawComplete: (shape: DrawnShapeUrl) => void;
}
