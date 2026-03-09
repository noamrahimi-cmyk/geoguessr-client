// React
import { useCallback } from 'react';

// MUI
import { Tooltip } from '@mui/material';

// Interfaces
import { DrawingTool } from '@/interfaces';

// Local Interfaces
import { DrawingToolbarProps } from './interfaces';

// Local Constants
import { DRAWING_TOOLS } from './constants';

// Local Styles
import { Container, ToolButton, ToolDivider, ToolPaper } from './DrawingToolbar.style';

/**
 * Floating toolbar on the left side of the map for selecting drawing tools.
 * Clicking the active tool deactivates it (toggles back to 'none').
 */
export const DrawingToolbar = ({ activeTool, onToolChange }: DrawingToolbarProps) => {
  const handleToolClick = useCallback(
    (toolId: DrawingTool) => {
      onToolChange(activeTool === toolId ? 'none' : toolId);
    },
    [activeTool, onToolChange],
  );

  return (
    <Container>
      <ToolPaper elevation={0}>
        {DRAWING_TOOLS.map((tool, index) => (
          <span key={tool.id}>
            {index > 0 && <ToolDivider />}
            <Tooltip title={`${tool.label} [${tool.shortcut}]`} placement="right" arrow>
              <ToolButton
                onClick={() => handleToolClick(tool.id)}
                isActive={activeTool === tool.id}
                aria-label={tool.label}
                aria-pressed={activeTool === tool.id}
              >
                {tool.icon}
              </ToolButton>
            </Tooltip>
          </span>
        ))}
      </ToolPaper>
    </Container>
  );
};
