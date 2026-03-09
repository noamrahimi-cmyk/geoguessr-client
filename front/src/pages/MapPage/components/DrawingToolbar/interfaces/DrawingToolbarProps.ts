// Interfaces
import { DrawingTool } from '@/interfaces';

export interface DrawingToolbarProps {
  activeTool: DrawingTool;
  onToolChange: (tool: DrawingTool) => void;
}
