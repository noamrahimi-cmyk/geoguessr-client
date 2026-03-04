import { useCallback } from 'react';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import Paper from '@mui/material/Paper';
import Tooltip from '@mui/material/Tooltip';
import HexagonIcon from '@mui/icons-material/Hexagon';
import RadioButtonCheckedIcon from '@mui/icons-material/RadioButtonChecked';

import type { DrawingTool } from '@/interfaces';

import { drawingToolbarStyles as styles } from './DrawingToolbar.style';

interface DrawingToolbarProps {
  activeTool: DrawingTool;
  onToolChange: (tool: DrawingTool) => void;
}

interface ToolConfig {
  id: DrawingTool;
  label: string;
  icon: React.ReactNode;
  shortcut: string;
}

const TOOLS: ToolConfig[] = [
  {
    id: 'radius',
    label: 'Draw Radius (Circle)',
    icon: <RadioButtonCheckedIcon fontSize="small" />,
    shortcut: 'R',
  },
  {
    id: 'polygon',
    label: 'Draw Polygon',
    icon: <HexagonIcon fontSize="small" />,
    shortcut: 'P',
  },
];

/**
 * Floating toolbar on the left side of the map for selecting drawing tools.
 * Clicking the active tool deactivates it (toggles back to 'none').
 */
const DrawingToolbar = ({ activeTool, onToolChange }: DrawingToolbarProps) => {
  const handleToolClick = useCallback(
    (toolId: DrawingTool) => {
      onToolChange(activeTool === toolId ? 'none' : toolId);
    },
    [activeTool, onToolChange],
  );

  return (
    <Box sx={styles.container}>
      <Paper elevation={0} sx={styles.paper}>
        {TOOLS.map((tool, index) => (
          <Box key={tool.id}>
            {index > 0 && <Divider sx={styles.divider} />}
            <Tooltip
              title={`${tool.label} [${tool.shortcut}]`}
              placement="right"
              arrow
            >
              <IconButton
                onClick={() => handleToolClick(tool.id)}
                sx={styles.toolButton(activeTool === tool.id)}
                aria-label={tool.label}
                aria-pressed={activeTool === tool.id}
              >
                {tool.icon}
              </IconButton>
            </Tooltip>
          </Box>
        ))}
      </Paper>
    </Box>
  );
};

export default DrawingToolbar;
