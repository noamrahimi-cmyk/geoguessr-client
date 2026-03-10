// React
import { useCallback, useState } from 'react';

// React Leaflet
import { Marker, Popup } from 'react-leaflet';

// MUI
import { Box, IconButton, Tooltip, Typography } from '@mui/material';

// MUI Icons
import { Check as CheckIcon, ContentCopy as CopyIcon } from '@mui/icons-material';

// Utils
import { formatCoordinates, formatDmsCoordinates, formatUtmCoordinates } from '@/utils';

// Local Interfaces
import { SearchMarkerProps } from './interfaces';

// Duration (ms) the copied checkmark remains visible
const COPY_FEEDBACK_DURATION = 1500;

/**
 * A single row in the coordinate copy panel, showing a format label,
 * the coordinate string, and a copy-to-clipboard button.
 */
const CoordinateRow = ({ label, value }: { label: string; value: string | null }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    if (!value) return;
    navigator.clipboard.writeText(value).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), COPY_FEEDBACK_DURATION);
    });
  }, [value]);

  if (!value) return null;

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

/**
 * Renders a Leaflet marker at the search result location with a popup.
 * The popup shows the coordinates in Geo, DMS, and UTM formats,
 * each with a copy-to-clipboard button.
 *
 * Must be rendered inside a react-leaflet <MapContainer>.
 */
export const SearchMarker = ({ target }: SearchMarkerProps) => {
  if (!target) return null;

  const geo = formatCoordinates(target, 6);
  const dms = formatDmsCoordinates(target);
  const utm = formatUtmCoordinates(target);

  return (
    <Marker position={[target.lat, target.lng]}>
      <Popup minWidth={240} maxWidth={300}>
        <Box sx={{ py: 0.5 }}>
          <Typography variant="caption" sx={{ fontWeight: 700, display: 'block', mb: 1 }}>
            Search Result
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
            <CoordinateRow label="Geo" value={geo} />
            <CoordinateRow label="DMS" value={dms} />
            <CoordinateRow label="UTM" value={utm} />
          </Box>
        </Box>
      </Popup>
    </Marker>
  );
};
