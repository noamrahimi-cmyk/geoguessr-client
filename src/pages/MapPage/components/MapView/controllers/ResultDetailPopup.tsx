// React
import { useEffect, useRef } from 'react';

// Leaflet
import L from 'leaflet';

// React Leaflet
import { CircleMarker, Marker, Popup } from 'react-leaflet';

// MUI
import { Box, Typography } from '@mui/material';

// MUI Icons
import { Star as StarIcon, StarBorder as StarBorderIcon } from '@mui/icons-material';

// Local Interfaces
import { ResultDetailPopupProps } from './interfaces';

// Local Constants
import { STAR_COUNT } from '../../../constants';

const invisibleIcon = L.divIcon({ className: '', iconSize: [0, 0] });

export const ResultDetailPopup = ({ item }: ResultDetailPopupProps) => {
  const markerRef = useRef<L.Marker>(null);
  const lat = parseFloat(item.coordinates[0]);
  const lng = parseFloat(item.coordinates[1]);

  // Auto-open popup whenever the selected item changes
  useEffect(() => {
    markerRef.current?.openPopup();
  }, [item]);

  return (
    <>
      {/* Visible dot at the result location */}
      <CircleMarker
        center={[lat, lng]}
        radius={7}
        pathOptions={{
          color: 'white',
          fillColor: '#1565C0',
          fillOpacity: 1,
          weight: 2,
        }}
      />

      {/* Invisible marker just to host the popup */}
      <Marker ref={markerRef} position={[lat, lng]} icon={invisibleIcon}>
        <Popup closeButton={false} autoPan={false} minWidth={220} maxWidth={240}>
          <Box sx={{ overflow: 'hidden', m: -1.25 }}>
            <img
              src={item.image}
              alt="Result"
              style={{ width: '100%', height: 130, objectFit: 'cover', display: 'block' }}
            />
            <Box sx={{ p: 1 }}>
              <Box sx={{ display: 'flex', gap: '2px', mb: 0.5 }}>
                {Array.from({ length: STAR_COUNT }).map((_, i) =>
                  i < item.stars ? (
                    <StarIcon key={i} sx={{ fontSize: 16, color: '#FFD700' }} />
                  ) : (
                    <StarBorderIcon key={i} sx={{ fontSize: 16, color: 'text.disabled' }} />
                  )
                )}
              </Box>
              <Typography variant="caption" display="block" sx={{ color: 'text.secondary' }}>
                {item.coordinates[0]}, {item.coordinates[1]}
              </Typography>
              <Typography variant="caption" display="block" sx={{ color: 'text.disabled' }}>
                {item.dateTaken}
              </Typography>
            </Box>
          </Box>
        </Popup>
      </Marker>
    </>
  );
};
