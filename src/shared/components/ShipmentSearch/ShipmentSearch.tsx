import React, { useState, useCallback, useEffect, useRef } from "react";
import { TextField, InputAdornment, IconButton, Box, CircularProgress } from "@mui/material";
import { Search, Clear } from "@mui/icons-material";
import type { Shipment } from "../../../services/types/shipment.types";
import { ShipmentService } from "../../../services";
import "./ShipmentSearch.scss";

interface ShipmentSearchProps {
  shipments: Shipment[];
  onSearchResults: (filteredShipments: Shipment[]) => void;
  placeholder?: string;
  className?: string;
  debounceMs?: number;
}

const ShipmentSearch: React.FC<ShipmentSearchProps> = ({
  shipments,
  onSearchResults,
  placeholder = "Search by label or client name...",
  className,
  debounceMs = 300,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const debounceRef = useRef<number | null>(null);

  const performSearch = useCallback(
    async (term: string) => {
      setIsLoading(true);
      try {
        if (!term.trim()) {
          onSearchResults(shipments);
          return;
        }

        const filteredShipments = await ShipmentService.searchShipmentsByKeyword(term);
        onSearchResults(filteredShipments);
      } catch (error) {
        console.error("Search failed:", error);
        onSearchResults([]);
      } finally {
        setIsLoading(false);
      }
    },
    [shipments, onSearchResults],
  );

  const debouncedSearch = useCallback(
    (term: string) => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }

      debounceRef.current = setTimeout(() => {
        performSearch(term);
      }, debounceMs);
    },
    [performSearch, debounceMs],
  );

  useEffect(() => {
    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, []);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSearchTerm(value);
    debouncedSearch(value);
  };

  const handleClear = () => {
    setSearchTerm("");
    debouncedSearch("");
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
                <CircularProgress size={20} className="shipment-search__loading-icon" />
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
