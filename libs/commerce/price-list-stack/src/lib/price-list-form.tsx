import React, { useContext } from 'react';
import './list.scss';
import { InputText, Strings, ThemeContext, colors } from '@zonofi/shared';
import { MenuItem } from '@mui/material';
import MultiInputDropDwon from './multi-input-drop-down';
import DatePickers from './date-picker';

export const PriceListFrom = () => {
  const currentTheme = useContext(ThemeContext); // theme context
  const { theme } = currentTheme;
  function endAdornment(): React.JSX.Element {
    return (
      <span
        style={{
          ...theme.fontConfig.semiBold,
          color: '#8590A2',
          fontSize: '14px',
        }}
      >
        {' '}
        32/40{' '}
      </span>
    );
  }
  const currencies = [
    {
      value: 'USD',
      label: '$',
    },
    {
      value: 'EUR',
      label: '€',
    },
    {
      value: 'BTC',
      label: '฿',
    },
    {
      value: 'JPY',
      label: '¥',
    },
  ];
  return (
    <div className="from-header">
      <div
        className="flex-column-gap"
        style={{
          height: '110px',
        }}
      >
        <span
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: '16px',
            color: `${colors.raisinBlack.secondary}`,
          }}
        >
          {Strings.DETAILS}
        </span>
        <div className="input-section">
          <InputText
            label={'Name'}
            value={''}
            required={true}
            name={'name'}
            onChange={() => {}}
            endAdornment={endAdornment()}
          />
          <InputText
            label={'Code'}
            value={''}
            required={true}
            name={'code'}
            onChange={() => {}}
            helperText="This is auto generated code, you can modify it."
            helperTextProps={{
              style: {
                ...theme.fontConfig.regular,
                fontSize: '12px',
                color: '#626F86',
                lineHeight: '12px',
                margin: '0px',
                marginTop: '4px',
              },
            }}
          />
          <InputText
            label={'Price List Type'}
            // value={''}
            required={true}
            name={'priceListType'}
            onChange={() => {}}
            isSelect={true}
            defaultValue="EUR"
          >
            {currencies.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </InputText>
        </div>
      </div>
      {/* Diveder */}
      <div className="divider" />
      {/* Criteria */}
      <div className="flex-column-gap">
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: '16px',
              color: `${colors.raisinBlack.secondary}`,
            }}
          >
            {Strings.CRITERIA}
          </span>
          <span
            style={{
              ...theme.fontConfig.regular,
              fontSize: '12px',
              color: '#626F86',
            }}
          >
            Define the combinations to set the criteria.
          </span>
        </div>
      </div>
      {/* Multiline DropDown  */}
      <div className="multi-drop-down">
        <MultiInputDropDwon
          required={true}
          title="CFAs Selection*"
          placeholder="Search CFA"
        />
        <MultiInputDropDwon
          title="Customers Selection"
          placeholder="Search Customers"
        />
      </div>
      <div className="divider" />
      {/* Active price list */}
      <div className="flex-column-gap" style={{ width: '718px' }}>
        <span
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: '16px',
            color: `${colors.raisinBlack.secondary}`,
          }}
        >
          {Strings.ACTIVATE_PRICE_LIST_ON}
        </span>
        <DatePickers label={'End Date'} isRequired={true} onChange={() => {}} />
        <div style={{ display: 'flex', gap: '16px' }}>
          <DatePickers
            label={'Start Date'}
            placeholder="Select date"
            onChange={() => {}}
          />
          <DatePickers
            label={'End Date'}
            placeholder="Select date"
            onChange={() => {}}
          />
        </div>
      </div>
    </div>
  );
};

export default PriceListFrom;
