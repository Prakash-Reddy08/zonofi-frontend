import React, { useContext, useState } from 'react';
import Checkbox from '@mui/material/Checkbox';
import TextField from '@mui/material/TextField';
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete';
import Icon from 'react-native-easy-icon';
import { Chip } from '@mui/material';
import { Avatar, SHARED_SVGS, ThemeContext } from '@zonofi/shared';

interface option {
  name: string;
  id: string;
}
interface MultiInputDropDwonProps {
  /**
   * Provide options which is shwon in the drop donw list.
   */
  options: option[];
  /**
   * Provide the tite of the drop down list.
   */
  title?: string;

  /**
   * Value for dorp down
   */
  value: any;
  /**
   * Callback function to be called on selcet of item from drop down list.
   */
  onSelectValue: (val: any) => void;
  /**
   * Placeholder text for the drop down
   */
  placeholder: string;
  /**
   * Provide this value for the required drop down (default: false)
   */
  required?: boolean;
  setAvatar?: React.JSX.Element;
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

export default function MultiInputDropDwon(props: MultiInputDropDwonProps) {
  const {
    title,
    options,
    placeholder,
    required,
    value,
    onSelectValue,
    setAvatar,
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
          '& MuiAutocomplete-inputRoot' : {
            fontFamily:"Segoe-UI",
            fontSize:"12px",
            fontWeight:'500',
          }
        }}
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
          if (newValue.find((option) => option.all))
            return onSelectValue(
              value.length === options.length ? [] : options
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
                    option.all ? !!(value.length === options.length) : selected
                  }
                />
                {setAvatar ? (
                  setAvatar
                ) : (
                  <Avatar cfa={true} title={option.name} size={24} />
                )}
                <span
                  style={{
                    fontFamily: 'Segoe-UI',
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
              },
            }}
            inputProps={{
              ...params.inputProps,
              sx: {
                '&::placeholder': {
                  color: '#BFC0C2',
                  opacity: 1,
                  fontSize: '14px',
                  fontFamily: 'Segoe-UI',
                },
              },
              style: { padding: 0, fontFamily:"Segoe-UI" },
            }}
          />
        )}
        renderTags={(value, getTagProps) =>
          value.map((option, index) => (
            <Chip
              size="small"
              avatar={
                setAvatar ? (
                  setAvatar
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
                fontFamily: 'Segoe-UI',
                border: '0.5px solid #CFD3D8',
                backgroundColor: '#FFFFFF',
                borderRadius: '4px',
                padding: '0px 8px',
              }}
            />
          ))
        }
      />
    </div>
  );
}
