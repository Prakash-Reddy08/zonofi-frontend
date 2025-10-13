import React, { useState } from 'react';
import './countries-list.scss';
import { CountryObject } from '@zonofi/seller-rtk-store';
import { COUNTRIES_DATA } from '@zonofi/common/constants/country-codes';
import { ZoInputText } from '@zonofi/zo-components';
import { SHARED_SVGS } from '@zonofi/shared';

interface CountriesListProps {
  closeCountriesDrawer: () => void;
  selectedCountry: CountryObject;
  setSelectedCountry: (val: CountryObject) => void;
  showCountryCode?: boolean;
}

export const CountriesList: React.FC<CountriesListProps> = ({
  closeCountriesDrawer,
  selectedCountry,
  setSelectedCountry,
  showCountryCode = false,
}) => {
  const [searchValue, setSearchValue] = useState<string>('');

  return (
    <div className="countries-list">
      <div className="countries-list-header">
        <ZoInputText
          name=""
          onBlur={() => {}}
          startAdornment={<img src={SHARED_SVGS.SearchIconBlack} alt="" />}
          placeholder="Search"
          inputFieldProps={{
            onChange: (e) => {
              const val = e.target.value;
              if (/^[A-Za-z]*$/.test(val)) {
                setSearchValue(val);
              }
            },
          }}
          value={searchValue}
        />
      </div>
      <div className="countries-list-body">
        {COUNTRIES_DATA.filter(
          (country) =>
            country.name.toLowerCase().includes(searchValue.toLowerCase()) ||
            country.code.toLowerCase().includes(searchValue.toLowerCase())
        ).map((country: CountryObject, index) => {
          return (
            <div
              className={`countries-list-body-item ${
                selectedCountry && selectedCountry?.code === country.code
                  ? 'selected'
                  : ''
              }`}
              onClick={() => {
                setSelectedCountry(country);
                closeCountriesDrawer();
              }}
              key={index}
            >
              <span className="countries-list-body-item-flag">
                {country?.flag}
              </span>
              <span className="countries-list-body-item-name primary-font-regular">
                {country?.name}
              </span>
              {showCountryCode && (
                <span className="countries-list-body-item-code primary-font-regular">
                  ({country?.dial_code})
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
