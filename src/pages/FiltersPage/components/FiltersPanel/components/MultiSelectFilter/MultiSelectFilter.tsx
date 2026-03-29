// MUI
import { AccordionDetails, AccordionSummary, Box, Checkbox, Typography } from '@mui/material';

// MUI Icons
import { ExpandMore as ExpandMoreIcon } from '@mui/icons-material';

// Local Interfaces
import { MultiSelectFilterProps } from './interfaces';

// Local Styles
import { AccordionRoot, OptionRow } from './MultiSelectFilter.style';

export const MultiSelectFilter = <T extends string | number>({
  label,
  options,
  selected,
  onChange,
  renderOption,
}: MultiSelectFilterProps<T>) => {
  const handleToggle = (option: T) => {
    const isSelected = selected.includes(option);
    onChange(isSelected ? selected.filter((s) => s !== option) : [...selected, option]);
  };

  const summary =
    selected.length === options.length ? 'All' : selected.length === 0 ? 'None' : `${selected.length}`;

  return (
    <AccordionRoot disableGutters>
      <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: 'rgba(255,255,255,0.7)' }} />}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', pr: 1 }}>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.9)', fontWeight: 500 }}>
            {label}
          </Typography>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem' }}>
            {summary}
          </Typography>
        </Box>
      </AccordionSummary>

      <AccordionDetails>
        {options.map((option) => (
          <OptionRow key={String(option)} onClick={() => handleToggle(option)}>
            <Checkbox
              size="small"
              checked={selected.includes(option)}
              sx={{
                color: 'rgba(255,255,255,0.4)',
                '&.Mui-checked': { color: '#42a5f5' },
                padding: '2px 8px 2px 0',
              }}
            />
            {renderOption ? (
              renderOption(option)
            ) : (
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.85)' }}>
                {String(option)}
              </Typography>
            )}
          </OptionRow>
        ))}
      </AccordionDetails>
    </AccordionRoot>
  );
};
