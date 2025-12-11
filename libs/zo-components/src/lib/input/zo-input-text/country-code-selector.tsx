import ClickAwayListener from '@mui/material/ClickAwayListener';
import Box from '@mui/system/Box';
import { COUNTRIES_DATA, CountryObject, i18nService } from '@zonofi/i18n';
import React, { useEffect, useRef, useState, useCallback } from 'react';
import KeyboardArrowDown from '@mui/icons-material/KeyboardArrowDown';
import SearchIcon from '@mui/icons-material/Search';
import Popper from '@mui/material/Popper';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import List from '@mui/material/List';
import './zo-input-text.scss';
import { SHARED_SVGS } from '@zonofi/shared';

interface CountryCodeSelectorProps {
  initial?: string;
  disabled?: boolean;
  onChange?: (val: string) => void;
}

export const CountryCodeSelector: React.FC<CountryCodeSelectorProps> = ({
  initial,
  disabled = false,
  onChange,
}) => {
  const anchorRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [selectedCountry, setSelectedCountry] = useState<
    CountryObject | undefined
  >();
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredCountries, setFilteredCountries] =
    useState<CountryObject[]>(COUNTRIES_DATA);

  // Track if country was manually selected to prevent re-initialization
  const isManuallySelectedRef = useRef(false);

  // Initialize on mount only
  useEffect(() => {
    const findAndSetCountry = () => {
      let foundCountry: CountryObject | undefined;

      if (initial) {
        const code = initial.startsWith('+') ? initial : `+${initial}`;
        foundCountry = COUNTRIES_DATA.find((x) => x.dial_code === code);
      } else {
        const defaultCountryCode = i18nService.getDefaultCountryCode();
        foundCountry = COUNTRIES_DATA.find(
          (x) => x.code === defaultCountryCode
        );
      }

      if (foundCountry) {
        i18nService.setCurrentCountryCode(foundCountry.code);
        setSelectedCountry(foundCountry);
      }
    };

    findAndSetCountry();
  }, []); // Only run on mount

  // Only update selected country if initial changes AND it's a valid dial code
  // This prevents partial phone numbers from changing the country
  useEffect(() => {
    if (initial && !isManuallySelectedRef.current) {
      const foundCountry = COUNTRIES_DATA.find((x) => x.dial_code === initial);

      // Only update if we found an exact match (valid dial code)
      // Skip partial matches that might be from typing
      if (foundCountry && foundCountry.dial_code === initial) {
        setSelectedCountry(foundCountry);
      }
    }
  }, [initial]);

  useEffect(() => {
    const handler = setTimeout(() => {
      const lowerSearch = searchTerm.toLowerCase().replace(/^\+/, '');

      const filtered = COUNTRIES_DATA.filter((country) => {
        const name = country.name.toLowerCase();
        const code = country.code.toLowerCase();
        const dialCode = country.dial_code.toLowerCase().replace(/^\+/, '');

        return (
          name.includes(lowerSearch) ||
          code.includes(lowerSearch) ||
          dialCode.includes(lowerSearch)
        );
      });

      setFilteredCountries(filtered);
    }, 300);

    return () => clearTimeout(handler);
  }, [searchTerm]);

  const handleSelect = useCallback(
    (country: CountryObject) => {
      setSelectedCountry(country);
      isManuallySelectedRef.current = true;
      setOpen(false);
      setSearchTerm('');
      setFilteredCountries(COUNTRIES_DATA);
      i18nService.setCurrentCountryCode(country.code);

      if (onChange) {
        onChange(country.dial_code.slice(1));
      }
    },
    [onChange]
  );

  const handleToggle = useCallback(() => {
    if (!disabled) {
      setOpen((prev) => !prev);
      setTimeout(() => {
        inputRef.current?.focus();
      }, 0);
    }
  }, [disabled]);

  return (
    <ClickAwayListener onClickAway={() => setOpen(false)}>
      <Box sx={{ position: 'relative', width: '100%' }}>
        <div
          ref={anchorRef}
          onClick={handleToggle}
          className="zo-input-country-code-selector-anchor"
        >
          {selectedCountry?.dial_code}
          {!disabled && (
            <img
              src={SHARED_SVGS.SelectArrowDown}
              className={`country-arrow-icon ${open ? 'rotate' : ''}`}
              alt="arrow"
            />
          )}
        </div>

        <Popper
          open={open}
          anchorEl={anchorRef.current}
          placement="bottom-start"
          modifiers={[{ name: 'offset', options: { offset: [0, 10] } }]}
          style={{ zIndex: 1300 }}
        >
          <Paper
            className="zo-input-country-code-selector-dropdown"
            elevation={4}
            sx={{
              boxShadow:
                'rgba(0, 0, 0, 0.2) 0px 5px 5px -3px, rgba(0, 0, 0, 0.14) 0px 8px 10px 1px, rgba(0, 0, 0, 0.12) 0px 3px 14px 2px',
            }}
          >
            <div className="zo-input-country-code-selector-dropdown-searchField">
              <TextField
                placeholder="Search"
                size="small"
                fullWidth
                inputRef={inputRef}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon fontSize="small" />
                    </InputAdornment>
                  ),
                  style: { fontSize: 14 },
                }}
                className="customer-search"
              />
            </div>
            <List
              dense
              className="zo-input-country-code-selector-dropdown-countrylist"
            >
              {filteredCountries.map((country) => (
                <div
                  key={country.code}
                  className="zo-input-country-code-selector-item primary-font-regular"
                  onClick={() => handleSelect(country)}
                >
                  {`${country.flag} ${country.name} (${country.dial_code})`}
                </div>
              ))}
            </List>
          </Paper>
        </Popper>
      </Box>
    </ClickAwayListener>
  );
};
