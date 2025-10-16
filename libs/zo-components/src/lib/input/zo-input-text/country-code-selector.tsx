import ClickAwayListener from '@mui/material/ClickAwayListener';
import Box from '@mui/system/Box';
import { COUNTRIES_DATA, CountryObject, i18nService } from '@zonofi/i18n';
import React, { useEffect, useRef, useState } from 'react';
import KeyboardArrowDown from '@mui/icons-material/KeyboardArrowDown';
import SearchIcon from '@mui/icons-material/Search';
import Popper from '@mui/material/Popper';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import List from '@mui/material/List';

interface CountryCodeSelectorProps {
  initial?: string;
  disabled?: boolean;
}

export const CountryCodeSelector: React.FC<CountryCodeSelectorProps> = ({
  initial,
  disabled = false,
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

  useEffect(() => {
    const defaultCountryCode = i18nService.getDefaultCountryCode();
    const defaultCountry = COUNTRIES_DATA.find((x) =>
      initial ? x.dial_code === initial : x.code === defaultCountryCode
    );
    setSelectedCountry(defaultCountry);
  }, [initial]);

  useEffect(() => {
    const handler = setTimeout(() => {
      const filtered = COUNTRIES_DATA.filter(
        (country) =>
          country.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          country.code.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredCountries(filtered);
    }, 300);

    return () => clearTimeout(handler);
  }, [searchTerm]);

  const handleSelect = (country: CountryObject) => {
    setSelectedCountry(country);
    setOpen(false);
    setSearchTerm('');
    setFilteredCountries(COUNTRIES_DATA);
    i18nService.setCurrentCountryCode(country.code);
  };

  return (
    <ClickAwayListener onClickAway={() => setOpen(false)}>
      <Box sx={{ position: 'relative', width: '100%' }}>
        <div
          ref={anchorRef}
          onClick={() => {
            if (!disabled) {
              setOpen((prev) => !prev);
              setTimeout(() => {
                inputRef.current?.focus();
              }, 0);
            }
          }}
          className="zo-input-country-code-selector-anchor"
        >
          {selectedCountry?.dial_code}
          {!disabled && <KeyboardArrowDown />}
        </div>

        <Popper
          open={open}
          anchorEl={anchorRef.current}
          placement="bottom-start"
          modifiers={[{ name: 'offset', options: { offset: [0, 8] } }]}
          style={{ zIndex: 1300 }}
        >
          <Paper className="zo-input-country-code-selector-dropdown">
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
            <List dense>
              {filteredCountries.map((country) => (
                <div
                  className="zo-input-country-code-selector-item"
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
