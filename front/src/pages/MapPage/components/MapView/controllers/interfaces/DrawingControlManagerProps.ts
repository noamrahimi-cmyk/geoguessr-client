import type { DrawingTool } from '@/interfaces';

export interface DrawingControlManagerProps {
  activeTool: DrawingTool;
  onDrawComplete: (tool: DrawingTool) => void;
}
