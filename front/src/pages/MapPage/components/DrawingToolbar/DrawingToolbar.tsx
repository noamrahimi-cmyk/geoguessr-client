import { useCallback } from 'react';
import Tooltip from '@mui/material/Tooltip';
import RadioButtonCheckedIcon from '@mui/icons-material/RadioButtonChecked';
import HexagonIcon from '@mui/icons-material/Hexagon';
import type { ReactNode } from 'react';

import type { DrawingTool } from '@/interfaces';

import { DRAWING_TOOLS } from './constants';
import type { DrawingToolConfig, DrawingToolbarProps } from './interfaces';
import { Container, ToolButton, ToolDivider, ToolPaper } from './DrawingToolbar.style';

const TOOL_ICONS: Record<DrawingToolConfig['id'], ReactNode> = {
  radius: <RadioButtonCheckedIcon fontSize="small" />,
  polygon: <HexagonIcon fontSize="small" />,
};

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
                {TOOL_ICONS[tool.id]}
              </ToolButton>
            </Tooltip>
          </span>
        ))}
      </ToolPaper>
    </Container>
  );
};
