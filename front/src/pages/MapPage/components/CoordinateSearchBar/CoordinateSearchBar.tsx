import { useCallback, useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import ClearIcon from '@mui/icons-material/Clear';
import SearchIcon from '@mui/icons-material/Search';

import type { Coordinates } from '@/interfaces';
import { parseCoordinates } from '@/utils';

import { coordinateSearchBarStyles as styles } from './CoordinateSearchBar.style';

interface CoordinateSearchBarProps {
  onSearch: (coordinates: Coordinates) => void;
}

/**
 * Search bar for coordinate-based map navigation.
 * Accepts coordinates in formats: "lat, lng" or "lat lng".
 * Triggers a smooth fly-to animation on the map.
 */
const CoordinateSearchBar = ({ onSearch }: CoordinateSearchBarProps) => {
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
      setError('Invalid format. Use: "lat, lng" (e.g. 32.0853, 34.7818)');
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

  return (
    <Box sx={styles.container}>
      <Paper elevation={0} sx={styles.paper}>
        <SearchIcon sx={styles.searchIcon} fontSize="small" />

        <TextField
          variant="outlined"
          placeholder="Search coordinates… (e.g. 32.0853, 34.7818)"
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value);
            if (error) setError(null);
          }}
          onKeyDown={handleKeyDown}
          sx={styles.input}
          inputProps={{ 'aria-label': 'coordinate search' }}
          size="small"
        />

        {inputValue && (
          <IconButton onClick={handleClear} sx={styles.clearButton} size="small" aria-label="clear">
            <ClearIcon fontSize="small" />
          </IconButton>
        )}

        <Button
          variant="contained"
          onClick={handleSearch}
          sx={styles.searchButton}
          disableElevation
        >
          Go
        </Button>
      </Paper>

      {error && (
        <Typography component="div" sx={styles.errorText}>
          {error}
        </Typography>
      )}
    </Box>
  );
};

export default CoordinateSearchBar;
