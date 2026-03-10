// Interfaces
import { DrawingTool } from '@/interfaces';

export const ACTIVE_TOOL_LABELS: Record<Exclude<DrawingTool, 'none'>, string> = {
  radius: 'Drawing radius — click and drag on the map. Press Esc or click the tool to cancel.',
  polygon: 'Drawing polygon — click to add points, double-click to finish.',
};
