import React from 'react';
import { Autocomplete, TextField, Chip } from '@mui/material';

export const AutoCompleteInput: React.FC<{
  name: string;
  inputVal: { label: string; val: string }[];
  onBlur: (key: string, val: string[]) => void;
  onOpen: () => void;
  isLoading: boolean;
  options: { label: string; val: string }[];
}> = ({ inputVal, name, onOpen, onBlur, isLoading, options }) => {
  return (
    <Autocomplete
      multiple
      id={name}
      limitTags={2}
      options={options || []}
      value={inputVal || []}
      onOpen={onOpen}
      isOptionEqualToValue={(option, value) => option.val === value.val}
      onChange={(event, newVal) => {
        onBlur(
          name,
          newVal.map((v) => v.val)
        );
      }}
      getOptionLabel={(option) => option.label}
      loading={isLoading}
      clearOnEscape={false}
      clearIcon={null}
      renderInput={(params) => (
        <TextField
          {...params}
          variant="standard"
          InputProps={{
            ...params.InputProps,
            disableUnderline: false,
          }}
          className="primary-font-regular seller-font-size-regular grow-customer-details-info-column-input"
        />
      )}
      sx={{
        flex: 1, // 👈 let it grow
        '& .MuiInputBase-root': {
          padding: 0,
          // flexWrap: 'nowrap', // 👈 keep chips in one row
        },
        '& .MuiChip-root': {
          flexShrink: 0, // 👈 prevent chips from squishing
        },
      }}
      renderTags={(value, getTagProps) =>
        value.map((option, index) => (
          <Chip
            {...getTagProps({ index })}
            key={option.val}
            label={option.label}
            size="small"
            sx={{
              borderRadius: '4px',
              height: 20,
              fontSize: '0.7rem',
              backgroundColor: '#f0f0f0',
              border: '1px solid #f0f0f0',
              color: '#000',
            }}
          />
        ))
      }
    />
  );
};
