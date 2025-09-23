import React, { useEffect, useState } from 'react';
import {
  Autocomplete,
  TextField,
  Chip,
  Checkbox,
  Skeleton,
  ListSubheader,
} from '@mui/material';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import CheckBoxIcon from '@mui/icons-material/CheckBox';

const icon = <CheckBoxOutlineBlankIcon fontSize="small" />;
const checkedIcon = <CheckBoxIcon fontSize="small" />;

export const AutoCompleteCFADivision: React.FC<{
  name: string;
  inputVal: { label: string; val: string; info?: string; icon?: any }[];
  onBlur?: (val: { code: string; name: string }[]) => void;
  onOpen: () => void;
  isUpdatingVal: boolean;
  isLoadingOptions: boolean;
  options: { label: string; val: string; info?: string; icon?: any }[];
  setSearchTerm: (searchKey: string) => void;
  handleSelectAllCheckBox: (status: boolean) => void;
}> = ({
  inputVal,
  name,
  onOpen,
  onBlur,
  isUpdatingVal,
  isLoadingOptions,
  options,
  setSearchTerm,
  handleSelectAllCheckBox,
}) => {
  const selectAllOption = { label: 'Select All', val: '__select_all__' };
  const [val, setVal] = useState<
    { label: string; val: string; info?: string; icon?: any }[]
  >([...inputVal]);

  const onChange = (
    e: any,
    newVal: React.SetStateAction<
      { label: string; val: string; info?: string; icon?: any }[]
    >
  ) => {
    setVal(newVal);
  };

  useEffect(() => {
    setVal(inputVal);
  }, [inputVal]);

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
      options={[selectAllOption, ...options]}
      value={val || []}
      onOpen={onOpen}
      isOptionEqualToValue={(option, value) => option?.val === value?.val}
      onChange={onChange}
      onBlurCapture={() => {
        onBlur && onBlur(val?.map((v) => ({ code: v?.val, name: v?.label })));
      }}
      getOptionLabel={(option) => option?.label}
      loading={isLoadingOptions}
      clearOnEscape={false}
      clearIcon={null}
      renderOption={(props, option, { selected }) => {
        const { key, ...optionProps } = props;
        return (
          <li
            {...props}
            key={key}
            className="primary-font-regular"
            style={{
              margin: 8,
              padding: '8px 4px',
              display: 'flex',
              alignItems: 'center',
              backgroundColor: selected ? '#f8f8f8ff' : '#fff',
              borderBottom: '1px solid #eee',
              cursor: 'pointer',
              borderRadius: 4,
              gap: 3,
            }}
          >
            <Checkbox
              icon={icon}
              checkedIcon={checkedIcon}
              checked={selected}
            />
            <div className="grow-customer-details-autocomplete-option">
              {option?.icon ? <img src={option?.icon} /> : <></>}
              <div className="grow-customer-details-autocomplete-option-label">
                <span className="seller-font-size-regular primary-font-semibold">
                  {option?.label}
                </span>
                <span className="seller-font-size-small">{option?.info}</span>
              </div>
            </div>
          </li>
        );
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          variant="outlined"
          InputProps={{
            ...params.InputProps,
            disableUnderline: true,
          }}
          className="primary-font-regular seller-font-size-regular grow-customer-details-info-column-input"
          sx={{
            '& .MuiOutlinedInput-root': {
              // make the base outline deterministic
              '& .MuiOutlinedInput-notchedOutline': {
                border: '1px solid #dfe0e0',
                transition: 'none', // stop animated border changes
              },
              // override hover (use the class selector)
              '&:hover .MuiOutlinedInput-notchedOutline': {
                border: '1px solid rgba(0,0,0,0.23)',
              },
              // override focus
              '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                border: '1px solid #32A7E8',
              },
              // optional: make sure no boxShadow is applied on focus
            },
          }}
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
        value?.map((option, index) => (
          <Chip
            {...getTagProps({ index })}
            key={option?.val}
            label={option?.label}
            size="small"
            onDelete={() => {
              onBlur &&
                onBlur(
                  val
                    ?.filter((i) => i?.val !== option?.val) // remove the deleted item
                    ?.map((v) => ({ code: v?.val, name: v?.label })) // transform to {code, name}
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
      renderGroup={(params) => [
        <ListSubheader
          key="select-all"
          onClick={() => {
            const isChecked =
              val.length === options.length && options.length > 0;
            handleSelectAllCheckBox(isChecked);
          }}
          style={{
            cursor: 'pointer',
            backgroundColor: '#f5f5f5',
            padding: '8px 12px',
            fontWeight: 600,
          }}
        >
          <Checkbox
            icon={icon}
            checkedIcon={checkedIcon}
            checked={val.length === options.length && options.length > 0}
          />
          Select All
        </ListSubheader>,
        <ul key={params.key}>{params.children}</ul>,
      ]}
    />
  );
};
