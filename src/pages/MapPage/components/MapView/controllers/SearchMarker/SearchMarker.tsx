// React Leaflet
import { Marker, Popup } from 'react-leaflet';

// MUI
import { Box, Typography } from '@mui/material';

// Local Components
import { CopyCoordinatesComponent } from './components';

// Local Interfaces
import { SearchMarkerProps } from './interfaces';

// Local Constants
import { COPY_COORDINATES } from './constants';

/**
 * Renders a Leaflet marker at the search result location with a popup.
 * The popup shows the coordinates in Geo, DMS, and UTM formats,
 * each with a copy-to-clipboard button.
 *
 * Must be rendered inside a react-leaflet <MapContainer>.
 */

export const SearchMarker = ({ target }: SearchMarkerProps) => {
  if (!target) return null;

  return (
    <Marker position={[target.lat, target.lng]}>
      <Popup minWidth={240} maxWidth={300}>
        <Box sx={{ py: 0.5 }}>
          <Typography variant="caption" sx={{ fontWeight: 700, display: 'block', mb: 1 }}>
            Search Result
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
            {COPY_COORDINATES.map(({ labelText, valueFunc }, index) => (
              <CopyCoordinatesComponent
                key={index}
                label={labelText}
                value={valueFunc(target) || ''}
              />
            ))}
          </Box>
        </Box>
      </Popup>
    </Marker>
  );
};
