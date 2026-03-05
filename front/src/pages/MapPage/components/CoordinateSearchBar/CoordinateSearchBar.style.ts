import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import SearchIcon from '@mui/icons-material/Search';
import { styled } from '@mui/material/styles';

export const Container = styled(Box)({
  position: 'absolute',
  top: 16,
  left: '50%',
  transform: 'translateX(-50%)',
  zIndex: 1000,
  width: '100%',
  maxWidth: 480,
  padding: '0 16px',
});

export const SearchPaper = styled(Paper)({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  padding: '6px 16px',
  backdropFilter: 'blur(8px)',
  backgroundColor: 'rgba(255,255,255,0.95)',
  borderRadius: '24px',
  boxShadow: '0 4px 24px rgba(0,0,0,0.3)',
  border: '1px solid rgba(255,255,255,0.6)',
});

export const SearchIconStyled = styled(SearchIcon)(({ theme }) => ({
  color: theme.palette.text.secondary,
  flexShrink: 0,
}));

export const SearchInput = styled(TextField)({
  flex: 1,
  '& .MuiInputBase-root': {
    fontSize: '0.9rem',
  },
  '& .MuiOutlinedInput-notchedOutline': {
    border: 'none',
  },
  '& .MuiInputBase-input': {
    paddingTop: '4px',
    paddingBottom: '4px',
    paddingLeft: 0,
    paddingRight: 0,
  },
});

export const ClearButton = styled(IconButton)(({ theme }) => ({
  padding: '4px',
  color: theme.palette.text.secondary,
}));

export const GoButton = styled(Button)({
  flexShrink: 0,
  padding: '4px 16px',
  fontSize: '0.8rem',
  fontWeight: 600,
});

export const ErrorText = styled(Typography)(({ theme }) => ({
  position: 'absolute',
  top: '100%',
  left: '50%',
  transform: 'translateX(-50%)',
  marginTop: '4px',
  padding: '4px 12px',
  backgroundColor: theme.palette.error.main,
  color: 'white',
  borderRadius: '8px',
  fontSize: '0.75rem',
  whiteSpace: 'nowrap',
  boxShadow: theme.shadows[2],
}));
