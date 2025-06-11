import React, { useContext } from 'react';
import { TextField } from '@mui/material';
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete';
import { ThemeContext } from '@zonofi/shared';
import './column-mapping-drop-down.scss';

interface Option {
  label: string;
  value: string;
  type?: string;
  inputValue?: string;
}

interface ColumnMappingDropDownProps {
  options: Option[];
  value: any;
  onChange: (val: React.SyntheticEvent<Element, Event>, values: any) => any;
  itemIndex: number;
  onSelect?: (val: React.SyntheticEvent<Element, Event>) => any;
  error?: boolean;
  errorMessage?: string;
}

const filter = createFilterOptions<Option>();

export const ColumnMappingDropDown: React.FC<ColumnMappingDropDownProps> = ({
  options,
  value,
  onSelect,
  onChange,
  itemIndex,
  error = false,
  errorMessage,
}) => {
  const { theme } = useContext(ThemeContext);
  return (
    <Autocomplete
      disablePortal
      options={options}
      style={{
        fontFamily: theme.fontConfig.regular.fontFamily,
      }}
      size="small"
      freeSolo
      selectOnFocus
      clearOnBlur
      handleHomeEndKeys
      filterOptions={(options, params) => {
        const filtered = filter(options, params);
        const { inputValue } = params;
        const isExisting = options.some(
          (option) => inputValue === option.value
        );
        if (inputValue !== '' && !isExisting) {
          filtered.push({
            label: `Add "${inputValue}"`,
            value: inputValue,
            inputValue: inputValue,
          });
        }
        return filtered;
      }}
      getOptionLabel={(option) => {
        if (typeof option === 'string') {
          return option;
        }
        return option.label;
      }}
      value={value}
      onChange={(e, newValue) => {
        if (typeof newValue === 'string') {
          onChange(e, newValue);
        } else if (newValue && newValue.inputValue) {
          onChange(e, {
            label: newValue?.inputValue,
            value: newValue?.inputValue,
          });
        } else {
          onChange(e, newValue);
        }
      }}
      onSelect={(e) => {
        onSelect && onSelect(e);
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          error={error}
          label="Select"
          inputProps={{
            ...params.inputProps,
            style: { fontSize: 13 },
          }}
          InputLabelProps={{
            ...params.InputLabelProps,
            style: {
              fontSize: 13,
            },
          }}
          InputProps={{
            ...params.InputProps,
            sx: { borderRadius: '5px' },
          }}
          helperText={
            errorMessage && (
              <div className="primary-font-regular" style={{ color: 'red' }}>
                {errorMessage}
              </div>
            )
          }
        />
      )}
    />
  );
};
