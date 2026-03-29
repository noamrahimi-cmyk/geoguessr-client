// MUI
import { AccordionDetails, AccordionSummary, Box, TextField, Typography } from '@mui/material';

// MUI Icons
import { ExpandMore as ExpandMoreIcon } from '@mui/icons-material';

// Local Interfaces
import { DateRangeFilterProps } from './interfaces';

// Local Styles
import { AccordionRoot, DATE_FIELD_SX } from './DateRangeFilter.style';

export const DateRangeFilter = ({
  label,
  fromValue,
  toValue,
  onFromChange,
  onToChange,
}: DateRangeFilterProps) => {
  const hasValue = fromValue !== null || toValue !== null;

  return (
    <AccordionRoot disableGutters>
      <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: 'rgba(255,255,255,0.7)' }} />}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', pr: 1 }}>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.9)', fontWeight: 500 }}>
            {label}
          </Typography>
          {hasValue && (
            <Typography variant="body2" sx={{ color: '#42a5f5', fontSize: '0.75rem' }}>
              Set
            </Typography>
          )}
        </Box>
      </AccordionSummary>

      <AccordionDetails>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          <TextField
            label="From"
            type="date"
            size="small"
            value={fromValue ?? ''}
            onChange={(e) => onFromChange(e.target.value || null)}
            InputLabelProps={{ shrink: true }}
            sx={DATE_FIELD_SX}
          />
          <TextField
            label="To"
            type="date"
            size="small"
            value={toValue ?? ''}
            onChange={(e) => onToChange(e.target.value || null)}
            InputLabelProps={{ shrink: true }}
            sx={DATE_FIELD_SX}
          />
        </Box>
      </AccordionDetails>
    </AccordionRoot>
  );
};
