// React
import { useState } from 'react';

// Hooks
import { useLogger } from '@/hooks';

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
  const [inputValue, setInputValue] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const { log } = useLogger();

  const handleSearch = () => {
    log('search', `Coordinates: ${inputValue}`, 'received');

    const trimmed = inputValue.trim();
    if (!trimmed) {
      setError('Please enter coordinates.');
    } else {
      const coordinates = parseCoordinates(trimmed);
      if (!coordinates) {
        // TODO: check if need to change to 34°47\'29"E 31°15\'10"N instead of 31°15\'10"N 34°47\'29"E
        setError(
          'Invalid format. Try: "34.79, 31.25" · "31°15\'10"N 34°47\'29"E" · "36N 668000 3450000"',
        );
      } else {
        setError(null);
        onSearch(coordinates);
      }
    }
  };

  const handleClear = () => {
    setInputValue('');
    setError(null);
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    event.key === 'Enter' && handleSearch();
    event.key === 'Escape' && handleClear();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    error && setError(null);
  };

  return (
    <Container>
      <SearchPaper elevation={0}>
        <SearchIconStyled fontSize="small" />

        <SearchInput
          variant="outlined"
          placeholder="Geo, DMS or UTM… (e.g. 34.79, 31.25)"
          value={inputValue}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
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
