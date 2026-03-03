import React, { useState, useEffect } from "react";
import {
  TextField,
  InputAdornment,
  IconButton,
  Box,
  CircularProgress,
} from "@mui/material";
import { Search, Clear } from "@mui/icons-material";
import { useDebounce } from "../../../hooks/useDebounce";

interface AssignmentSearchProps {
  keyword: string;
  onKeywordChange: (keyword: string) => void;
  isLoading?: boolean;
  onPageReset?: () => void;
  placeholder?: string;
  className?: string;
  debounceMs?: number;
}

const AssignmentSearch: React.FC<AssignmentSearchProps> = ({
  keyword,
  onKeywordChange,
  isLoading = false,
  onPageReset,
  placeholder = "Search assignments by label...",
  className,
  debounceMs = 300,
}) => {
  const [searchTerm, setSearchTerm] = useState(keyword);
  const debouncedSearchTerm = useDebounce(searchTerm, debounceMs);

  useEffect(() => {
    onKeywordChange(debouncedSearchTerm);
  }, [debouncedSearchTerm, onKeywordChange, onPageReset]);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSearchTerm(value);
    if (onPageReset) onPageReset();
  };

  const handleClear = () => {
    setSearchTerm("");
    if (onPageReset) onPageReset();
  };

  return (
    <Box className={`assignment-search ${className || ""}`}>
      <TextField
        value={searchTerm}
        onChange={handleInputChange}
        placeholder={placeholder}
        variant="outlined"
        size="small"
        fullWidth
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              {isLoading ? (
                <CircularProgress size={20} />
              ) : (
                <Search />
              )}
            </InputAdornment>
          ),
          endAdornment: searchTerm && (
            <InputAdornment position="end">
              <IconButton onClick={handleClear} size="small" aria-label="Clear search">
                <Clear />
              </IconButton>
            </InputAdornment>
          ),
        }}
      />
    </Box>
  );
};

export default AssignmentSearch;
