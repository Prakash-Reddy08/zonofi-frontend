import React, { useEffect, useState } from 'react';
import {
  Autocomplete,
  TextField,
  Chip,
  Checkbox,
  Skeleton,
} from '@mui/material';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import CheckBoxIcon from '@mui/icons-material/CheckBox';

const icon = <CheckBoxOutlineBlankIcon fontSize="small" />;
const checkedIcon = <CheckBoxIcon fontSize="small" />;

export const AutoCompleteInput: React.FC<{
  name: string;
  inputVal: { label: string; val: string }[];
  onBlur: (val: string[]) => void;
  onOpen: () => void;
  isUpdatingVal: boolean;
  isLoadingOptions: boolean;
  options: { label: string; val: string }[];
}> = ({
  inputVal,
  name,
  onOpen,
  onBlur,
  isUpdatingVal,
  isLoadingOptions,
  options,
}) => {
  const [val, setVal] = useState<{ label: string; val: string }[]>([]);

  const onChange = (
    e: any,
    newVal: React.SetStateAction<{ label: string; val: string }[]>
  ) => {
    setVal(newVal);
  };

  useEffect(() => {
    setVal(inputVal);
  }, [inputVal]);

  console.log('val: ', val);

  if (isUpdatingVal) {
    return (
      <Skeleton
        animation="wave"
        variant="text"
        width={170}
        height={16}
        sx={{ padding: '3px 0' }}
      />
    );
  }

  return (
    <Autocomplete
      multiple
      disableCloseOnSelect
      id={name}
      limitTags={2}
      options={options || []}
      value={val || []}
      onOpen={onOpen}
      isOptionEqualToValue={(option, value) => option.val === value.val}
      onChange={onChange}
      onBlurCapture={() => {
        onBlur(val?.map((v) => v?.val));
      }}
      getOptionLabel={(option) => option.label}
      loading={isLoadingOptions}
      clearOnEscape={false}
      clearIcon={null}
      renderOption={(props, option, { selected }) => {
        const { key, ...optionProps } = props;
        return (
          <li
            {...props}
            key={key}
            className="seller-font-size-small primary-font-regular"
            style={{
              padding: '3px 8px',
              display: 'flex',
              alignItems: 'center',
              backgroundColor: selected ? '#f5f5f5' : '#fff',
              borderBottom: '1px solid #eee',
            }}
          >
            <Checkbox
              icon={icon}
              checkedIcon={checkedIcon}
              style={{ marginRight: 2 }}
              checked={selected}
            />
            {option.label}
          </li>
        );
      }}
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
            onDelete={() => {
              onBlur(
                val
                  ?.filter((i) => {
                    return i?.val !== option?.val;
                  })
                  ?.map((v) => v?.val)
              );
            }}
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
