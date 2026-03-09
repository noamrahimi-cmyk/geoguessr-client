// React
import { useCallback, useState } from 'react';

// MUI Icons
import { Clear as ClearIcon } from '@mui/icons-material';

// Utils
import { parseCoordinates } from '@/utils';

// Local Interfaces
import { CoordinateSearchBarProps } from './interfaces';

// Local Styles
import {
  ClearButton,
  Container,
  ErrorText,
  GoButton,
  SearchIconStyled,
  SearchInput,
  SearchPaper,
} from './CoordinateSearchBar.style';

export const CoordinateSearchBar = ({ onSearch }: CoordinateSearchBarProps) => {
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSearch = useCallback(() => {
    const trimmed = inputValue.trim();
    if (!trimmed) {
      setError('Please enter coordinates.');
      return;
    }

    const coordinates = parseCoordinates(trimmed);
    if (!coordinates) {
      setError('Invalid format. Try: "31.25, 34.79" · "31°15\'10"N 34°47\'29"E" · "36N 668000 3450000"');
      return;
    }

    setError(null);
    onSearch(coordinates);
  }, [inputValue, onSearch]);

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if (event.key === 'Enter') handleSearch();
      if (event.key === 'Escape') {
        setInputValue('');
        setError(null);
      }
    },
    [handleSearch],
  );

  const handleClear = useCallback(() => {
    setInputValue('');
    setError(null);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    if (error) setError(null);
  };

  return (
    <Container>
      <SearchPaper elevation={0}>
        <SearchIconStyled fontSize="small" />

        <SearchInput
          variant="outlined"
          placeholder="Geo, DMS or UTM… (e.g. 31.25, 34.79)"
          value={inputValue}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          inputProps={{ 'aria-label': 'coordinate search' }}
          size="small"
        />

        {inputValue && (
          <ClearButton onClick={handleClear} size="small" aria-label="clear">
            <ClearIcon fontSize="small" />
          </ClearButton>
        )}

        <GoButton variant="contained" onClick={handleSearch} disableElevation>
          Go
        </GoButton>
      </SearchPaper>

      {error && <ErrorText>{error}</ErrorText>}
    </Container>
  );
};
