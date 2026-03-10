// MUI Icons
import { Hexagon as HexagonIcon, RadioButtonChecked as RadioButtonCheckedIcon } from '@mui/icons-material';

// Local Interfaces
import { DrawingToolConfig } from '../interfaces';

export const DRAWING_TOOLS: DrawingToolConfig[] = [
  { id: 'radius', label: 'Draw Radius (Circle)', shortcut: 'R', icon: <RadioButtonCheckedIcon fontSize="small" /> },
  { id: 'polygon', label: 'Draw Polygon', shortcut: 'P', icon: <HexagonIcon fontSize="small" /> },
];
