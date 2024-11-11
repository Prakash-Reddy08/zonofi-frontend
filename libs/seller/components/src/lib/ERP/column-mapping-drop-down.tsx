import React, { useContext } from 'react';
import { Autocomplete, TextField } from '@mui/material';
import { ThemeContext } from '@zonofi/shared';
import './column-mapping-drop-down.scss';

interface ColumnMappingDropDownProps {
  options: {
    label: string;
    value: string;
  }[];
  value: any;
  onChange: (val: React.SyntheticEvent<Element, Event>, values: any) => any;
  itemIndex: number;
  onSelect?: (val: React.SyntheticEvent<Element, Event>) => any;
  error?: boolean;
}

export const ColumnMappingDropDown: React.FC<ColumnMappingDropDownProps> = ({
  options,
  value,
  onSelect,
  onChange,
  itemIndex,
  error = false,
}) => {
  const { theme } = useContext(ThemeContext);
  return (
    <Autocomplete
      disablePortal
      options={options}
      style={{
        marginLeft: 5,
        marginRight: 5,
        marginTop: 5,
        marginBottom: 5,
        fontFamily: theme.fontConfig.regular.fontFamily,
      }}
      getOptionLabel={(option) => option?.label}
      size="small"
      //   renderOption={(props, option) => {
      //     return (
      //       <div key={props?.id} className="column-mapping-option">
      //         <span className="column-mapping-option-label">{option?.label}</span>
      //       </div>
      //     );
      //   }}
      sx={{
        '& .MuiAutocomplete-option': {
          fontSize: '18px', // Adjust font size here
        },
      }}
      value={value}
      onChange={(e, values) => {
        onChange(e, values);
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
        />
      )}
    />
  );
};
