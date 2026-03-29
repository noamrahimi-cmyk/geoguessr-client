// MUI
import { Typography } from '@mui/material';

// Services
import { filtersService } from '@/services/filters.service';

// Constants
import { STAR_OPTIONS, IMAGE_TYPE_OPTIONS, ZONE_OPTIONS } from '@/constants';

// Local Hooks
import { useFiltersUrlSync } from './hooks/useFiltersUrlSync';

// Local Interfaces
import { FiltersPanelProps } from './interfaces';

// Local Components
import { DateRangeFilter, MultiSelectFilter, StarRatingOption } from './components';

// Local Styles
import {
  CancelButton,
  ClearButton,
  DrawerFooter,
  DrawerHeader,
  DrawerRoot,
  FiltersList,
  SendButton,
} from './FiltersPanel.style';

export const FiltersPanel = ({ shape, onCancel }: FiltersPanelProps) => {
  const {
    filters,
    setStarCount,
    setImageType,
    setZone,
    setImageDateFrom,
    setImageDateTo,
    setAddDateFrom,
    setAddDateTo,
    clearAllFilters,
  } = useFiltersUrlSync();

  const isSendDisabled =
    filters.starCount.length === 0 && filters.imageType.length === 0 && filters.zone.length === 0;

  const handleSend = () => {
    filtersService.send(shape, filters);
  };

  return (
    <DrawerRoot>
      <DrawerHeader>
        <Typography variant="subtitle2" fontWeight={600} color="rgba(255,255,255,0.9)">
          Filters
        </Typography>
        <CancelButton
          onClick={onCancel}
          variant="outlined"
          size="small"
          aria-label="cancel and remove shape"
        >
          Cancel
        </CancelButton>
      </DrawerHeader>

      <FiltersList>
        <DateRangeFilter
          label="Image Date"
          fromValue={filters.imageDateFrom}
          toValue={filters.imageDateTo}
          onFromChange={setImageDateFrom}
          onToChange={setImageDateTo}
        />

        <MultiSelectFilter
          label="Star Count"
          options={STAR_OPTIONS}
          selected={filters.starCount}
          onChange={setStarCount}
          renderOption={(count) => <StarRatingOption count={count} />}
        />

        <MultiSelectFilter
          label="Image Type"
          options={IMAGE_TYPE_OPTIONS}
          selected={filters.imageType}
          onChange={setImageType}
        />

        <MultiSelectFilter
          label="Zone"
          options={ZONE_OPTIONS}
          selected={filters.zone}
          onChange={setZone}
        />

        <DateRangeFilter
          label="Add Date"
          fromValue={filters.addDateFrom}
          toValue={filters.addDateTo}
          onFromChange={setAddDateFrom}
          onToChange={setAddDateTo}
        />
      </FiltersList>

      <DrawerFooter>
        <ClearButton onClick={clearAllFilters} variant="outlined" size="small">
          Clear All
        </ClearButton>
        <SendButton onClick={handleSend} variant="contained" size="small" disabled={isSendDisabled}>
          Send
        </SendButton>
      </DrawerFooter>
    </DrawerRoot>
  );
};
