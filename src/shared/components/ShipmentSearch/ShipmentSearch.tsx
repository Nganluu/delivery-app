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
import "./ShipmentSearch.scss";

interface ShipmentSearchProps {
  keyword: string;
  onKeywordChange: (keyword: string) => void;
  isLoading?: boolean;
  onPageReset?: () => void;
  placeholder?: string;
  className?: string;
  debounceMs?: number;
}

const ShipmentSearch: React.FC<ShipmentSearchProps> = ({
  keyword,
  onKeywordChange,
  isLoading = false,
  onPageReset,
  placeholder = "Search by label or client name...",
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
    <Box className={`shipment-search ${className || ""}`}>
      <TextField
        value={searchTerm}
        onChange={handleInputChange}
        placeholder={placeholder}
        variant="outlined"
        size="small"
        fullWidth
        className="shipment-search__input"
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              {isLoading ? (
                <CircularProgress
                  size={20}
                  className="shipment-search__loading-icon"
                />
              ) : (
                <Search className="shipment-search__search-icon" />
              )}
            </InputAdornment>
          ),
          endAdornment: searchTerm && (
            <InputAdornment position="end">
              <IconButton
                onClick={handleClear}
                size="small"
                className="shipment-search__clear-button"
                aria-label="Clear search"
              >
                <Clear />
              </IconButton>
            </InputAdornment>
          ),
        }}
      />
    </Box>
  );
};

export default ShipmentSearch;
