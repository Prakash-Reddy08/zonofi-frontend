import React, { useContext, useState } from 'react';
import Checkbox from '@mui/material/Checkbox';
import TextField from '@mui/material/TextField';
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete';
import Icon from 'react-native-easy-icon';
import { Chip } from '@mui/material';
import { Avatar, SHARED_SVGS, ThemeContext } from '@zonofi/shared';

interface Option {
  name: string;
  id: string;
}

interface MultiInputDropDownProps {
  title: string;
  placeholder: string;
  required?: boolean;
  value: Option[];
  onSelectValue: (value: Option[]) => void;
  options: Option[];
  setAvatar?: React.ReactNode;
  searchable?: boolean;
  onSearch?: (searchTerm: string) => void;
  disabled?: boolean;
}

const uncheckedIcon = (
  <img
    alt="uncheckedBox"
    src={SHARED_SVGS.UncheckedBox}
    width="16px"
    height="16px"
    style={{ marginTop: '2px' }}
  />
);
const checkedIcon = (
  <Icon type={'antdesign'} name={'checksquare'} size={16} color="#2C9AD9" />
);
const closeIcon = (
  <Icon
    type={'evilicon'}
    name={'close'}
    size={16}
    color="#626F86"
    //@ts-ignore
    style={{ cursor: 'pointer' }}
  />
);

export const MultiInputDropDwon = (props: MultiInputDropDownProps) => {
  const {
    title,
    options,
    placeholder,
    required,
    value,
    onSelectValue,
    setAvatar,
    searchable,
    onSearch,
    disabled = false,
  } = props;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [borderColor, setBorderColor] = useState('#626F86');

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
        flex: 1,
      }}
    >
      <span
        style={{
          ...theme.fontConfig.regular,
          fontSize: '14px',
          color: '#091E42',
        }}
      >
        {title}
      </span>
      <Autocomplete
        multiple
        value={value}
        disableCloseOnSelect
        limitTags={4}
        options={options}
        sx={{
          '& fieldset': {
            border: 'none',
          },
          '& MuiAutocomplete-inputRoot': {
            fontFamily: 'Segoe-UI-VF',
            fontSize: '12px',
            fontWeight: '500',
          },
          filter: disabled ? 'blur(1px)' : 'none', // Replace "someCondition" with your actual logic
          pointerEvents: disabled ? 'none' : 'auto', // Prevent interaction if blurred
        }}
        disabled={disabled}
        ListboxProps={{
          sx: {
            '& .MuiAutocomplete-option[aria-selected="true"]': {
              backgroundColor: 'white',
            },
          },
        }}
        style={{ width: '100%' }}
        clearIcon={null}
        onChange={(event, newValue) => {
          if (
            event.nativeEvent instanceof KeyboardEvent &&
            event.nativeEvent.key === 'Backspace'
          ) {
            return;
          }
          if (newValue.find((option) => option.all))
            return onSelectValue(
              value?.length === options?.length ? [] : options
            );
          onSelectValue(newValue);
        }}
        getOptionLabel={(option: any) => option.name}
        isOptionEqualToValue={(option, value) => option.id === value.id}
        filterOptions={(options: any, params: any) => {
          const filter = createFilterOptions();
          const filtered = filter(options, params);
          return [
            // { name: 'Select All', all: true },
            ...filtered,
          ];
        }}
        onKeyDown={(event) => {
          if (event.key === 'Backspace') {
            event.stopPropagation();
          }
        }}
        renderOption={(props, option, { selected }) => {
          return (
            <li {...props}>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  gap: '12px',
                  alignItems: 'center',
                }}
              >
                <Checkbox
                  style={{ padding: '0px', textTransform: 'capitalize' }}
                  icon={uncheckedIcon}
                  checkedIcon={checkedIcon}
                  checked={
                    option.all
                      ? !!(value?.length === options?.length)
                      : selected
                  }
                />
                {setAvatar ? (
                  setAvatar
                ) : (
                  <Avatar cfa={true} title={option.name} size={24} />
                )}
                <span
                  style={{
                    fontFamily: 'Segoe-UI-VF',
                    fontSize: '14px',
                    textTransform: 'capitalize',
                  }}
                >
                  {option.name}
                </span>
              </div>
            </li>
          );
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            required={required}
            placeholder={placeholder}
            InputProps={{
              ...params.InputProps,
              onChange: (event) => {
                if (onSearch) {
                  onSearch(event.target.value);
                }
              },
              endAdornment: null,
              onFocus: () => setBorderColor('#33A7E8'),
              onBlur: () => setBorderColor('#626F86'),
              sx: {
                minHeight: '88px',
                maxHeight: '88px',
                alignItems: 'flex-start',
                border: `1px solid ${borderColor}`,
                overflow: 'auto',
                borderRadius: '6px',
                '& .MuiAutocomplete-endAdornment': {
                  position: 'relative',
                  top: 0,
                },
                '& .MuiInputBase-root': {
                  flexWrap: 'wrap',
                  gap: '8px',
                  padding: '8px',
                },
                '& .MuiAutocomplete-tag': {
                  margin: 0,
                },
                '& .MuiInputBase-input': {
                  width: '100% !important',
                  minHeight: '24px',
                  marginBottom: '8px',
                  paddingBottom: '8px !important',
                  padding: '0 !important',
                },
              },
            }}
            inputProps={{
              ...params.inputProps,
              sx: {
                '&::placeholder': {
                  color: '#BFC0C2',
                  opacity: 1,
                  fontSize: '14px',
                  fontFamily: 'Segoe-UI-VF',
                },
              },
              style: { padding: 0, fontFamily: 'Segoe-UI-VF' },
            }}
          />
        )}
        renderTags={(value, getTagProps) =>
          value.map((option, index) => (
            <Chip
              size="small"
              avatar={
                setAvatar ? (
                  (setAvatar as React.ReactElement)
                ) : (
                  <Avatar cfa={true} title={option.name} size={16} />
                )
              }
              label={
                <span style={{ textTransform: 'capitalize' }}>
                  {option.name}
                </span>
              }
              deleteIcon={closeIcon}
              {...getTagProps({ index })}
              style={{
                fontSize: '12px',
                fontFamily: 'Segoe-UI-VF',
                border: '0.5px solid #CFD3D8',
                backgroundColor: '#FFFFFF',
                borderRadius: '4px',
                marginRight: '4px',
                padding: '0px 8px',
              }}
            />
          ))
        }
      />
    </div>
  );
};
