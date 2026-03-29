// MUI
import { Box, Typography } from '@mui/material';

// MUI Icons
import { Star as StarIcon, StarBorder as StarBorderIcon } from '@mui/icons-material';

// Constants
import { MAX_STARS } from '@/constants';

// Local Interfaces
import { StarRatingOptionProps } from './interfaces';

export const StarRatingOption = ({ count }: StarRatingOptionProps) => (
  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
    {Array.from({ length: MAX_STARS }).map((_, i) =>
      i < count ? (
        <StarIcon key={i} sx={{ fontSize: 15, color: '#FFD700' }} />
      ) : (
        <StarBorderIcon key={i} sx={{ fontSize: 15, color: 'rgba(255,255,255,0.4)' }} />
      ),
    )}
    <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.85)', ml: 0.5, fontSize: '0.8rem' }}>
      {count === 0 ? 'No stars' : `${count} star${count > 1 ? 's' : ''}`}
    </Typography>
  </Box>
);
