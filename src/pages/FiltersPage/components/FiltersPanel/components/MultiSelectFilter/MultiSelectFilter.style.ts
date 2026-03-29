// MUI
import { Accordion, Box, styled } from '@mui/material';

export const AccordionRoot = styled(Accordion)({
  backgroundColor: 'transparent',
  boxShadow: 'none',
  borderBottom: '1px solid rgba(255,255,255,0.08)',
  '&:before': { display: 'none' },
  '&.Mui-expanded': { margin: 0 },
  '& .MuiAccordionSummary-root': { minHeight: 44, padding: '0 16px' },
  '& .MuiAccordionSummary-content': { margin: '8px 0' },
  '& .MuiAccordionDetails-root': { padding: '0 16px 12px' },
});

export const OptionRow = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  cursor: 'pointer',
  padding: '3px 4px',
  borderRadius: 4,
  '&:hover': {
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
});
