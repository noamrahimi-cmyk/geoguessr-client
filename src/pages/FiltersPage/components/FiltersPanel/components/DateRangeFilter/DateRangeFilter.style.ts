// MUI
import { Accordion, styled } from '@mui/material';

export const AccordionRoot = styled(Accordion)({
  backgroundColor: 'transparent',
  boxShadow: 'none',
  borderBottom: '1px solid rgba(255,255,255,0.08)',
  '&:before': { display: 'none' },
  '&.Mui-expanded': { margin: 0 },
  '& .MuiAccordionSummary-root': { minHeight: 44, padding: '0 16px' },
  '& .MuiAccordionSummary-content': { margin: '8px 0' },
  '& .MuiAccordionDetails-root': { padding: '0 16px 16px' },
});

export const DATE_FIELD_SX = {
  '& .MuiInputBase-root': { color: 'rgba(255,255,255,0.85)' },
  '& .MuiInputLabel-root': { color: 'rgba(255,255,255,0.5)' },
  '& .MuiInputLabel-root.Mui-focused': { color: '#42a5f5' },
  '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.2)' },
  '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.4)' },
  '& .Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#42a5f5' },
  '& input[type="date"]::-webkit-calendar-picker-indicator': {
    filter: 'invert(1) opacity(0.5)',
    cursor: 'pointer',
  },
} as const;
