// MUI
import { Box, styled } from '@mui/material';

export const ThumbnailGrid = styled(Box)({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
  gap: 12,
  padding: 4,
});

export const ThumbnailCard = styled(Box)({
  borderRadius: 8,
  overflow: 'hidden',
  cursor: 'pointer',
  border: '2px solid transparent',
  backgroundColor: '#141424',
  transition: 'transform 0.15s ease, border-color 0.15s ease',
  '&:hover': {
    transform: 'scale(1.03)',
    borderColor: '#42A5F5',
  },
});

export const ThumbnailImage = styled('img')({
  width: '100%',
  aspectRatio: '1',
  objectFit: 'cover',
  display: 'block',
});

export const ThumbnailInfo = styled(Box)({
  padding: '6px 8px',
});
