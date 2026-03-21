// React
import { useState } from 'react';

// Hooks
import { useLogger } from '@/hooks';

// MUI
import { Box, IconButton, Tooltip, Typography } from '@mui/material';

// MUI Icons
import { Check as CheckIcon, ContentCopy as CopyIcon } from '@mui/icons-material';

// Local Interfaces
import { CopyCoordinatesComponentProps } from './interfaces/CopyCoordinatesComponentProps';

// Local Constants
import { COPY_FEEDBACK_DURATION } from './constants';

/**
 * A single row in the coordinate copy panel, showing a format label,
 * the coordinate string, and a copy-to-clipboard button.
 */
export const CopyCoordinatesComponent = ({ label, value }: CopyCoordinatesComponentProps) => {
  const [copied, setCopied] = useState(false);
  const { log } = useLogger();

  const handleCopy = () => {
    log('copy', `Coordinates: ${value}`, 'sending');
    navigator.clipboard.writeText(value).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), COPY_FEEDBACK_DURATION);
    });
  };

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, minWidth: 0 }}>
      <Typography
        variant="caption"
        sx={{ fontWeight: 700, minWidth: 32, color: 'text.secondary', flexShrink: 0 }}
      >
        {label}
      </Typography>
      <Typography
        variant="caption"
        sx={{ flex: 1, fontFamily: 'monospace', fontSize: '0.72rem', wordBreak: 'break-all' }}
      >
        {value}
      </Typography>
      <Tooltip title={copied ? 'Copied!' : 'Copy'} placement="right">
        <IconButton size="small" onClick={handleCopy} sx={{ p: 0.25, flexShrink: 0 }}>
          {copied ? (
            <CheckIcon sx={{ fontSize: 14, color: 'success.main' }} />
          ) : (
            <CopyIcon sx={{ fontSize: 14 }} />
          )}
        </IconButton>
      </Tooltip>
    </Box>
  );
};
