// MUI
import { Box, CircularProgress, Typography } from '@mui/material';

// MUI Icons
import { Close as CloseIcon, Star as StarIcon, StarBorder as StarBorderIcon } from '@mui/icons-material';

// Local Interfaces
import { ResultsDrawerProps } from './interfaces';

// Local Constants
import { STAR_COUNT } from '../../constants';

// Local Styles
import {
  CloseButton,
  DrawerHeader,
  DrawerRoot,
  ItemCard,
  ItemImage,
  ItemOverlay,
  ItemsList,
  StarsOverlay,
} from './ResultsDrawer.style';

export const ResultsDrawer = ({ results, isLoading, onClose, onItemClick }: ResultsDrawerProps) => (
  <DrawerRoot>
    <DrawerHeader>
      <Typography variant="subtitle2" fontWeight={600} color="rgba(255,255,255,0.9)">
        {isLoading ? 'Loading…' : `Results (${results?.length ?? 0})`}
      </Typography>
      <CloseButton onClick={onClose} size="small" aria-label="close results">
        <CloseIcon fontSize="small" />
      </CloseButton>
    </DrawerHeader>

    {isLoading ? (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flex: 1 }}>
        <CircularProgress size={32} sx={{ color: 'rgba(255,255,255,0.6)' }} />
      </Box>
    ) : (
      <ItemsList>
        {(results ?? []).map((item, index) => (
          <ItemCard key={index} onClick={() => onItemClick(item)}>
            <ItemImage src={item.image} alt={`Result ${index + 1}`} />

            <StarsOverlay>
              {Array.from({ length: STAR_COUNT }).map((_, i) =>
                i < item.stars ? (
                  <StarIcon key={i} sx={{ fontSize: 18, color: '#FFD700', filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.8))' }} />
                ) : (
                  <StarBorderIcon key={i} sx={{ fontSize: 18, color: 'rgba(255,255,255,0.7)', filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.8))' }} />
                )
              )}
            </StarsOverlay>

            <ItemOverlay className="item-overlay" />
          </ItemCard>
        ))}
      </ItemsList>
    )}
  </DrawerRoot>
);
