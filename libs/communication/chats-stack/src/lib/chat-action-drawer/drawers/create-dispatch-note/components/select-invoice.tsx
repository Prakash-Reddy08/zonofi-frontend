import React, { useEffect } from 'react';
import {
  CircularProgress,
  FormControl,
  InputAdornment,
  MenuItem,
  OutlinedInput,
  Select,
  SelectChangeEvent,
} from '@mui/material';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';

interface SelecteOrderProps {
  placeholder: string;
  value: string[];
  onChange: (val: string[]) => void;
  onOpenDropDown?: () => void;
  startAdornment?: React.JSX.Element;
  isLoading?: boolean;
  optionList: {
    id: string;
    name: string;
    date: string;
    orderValue: string;
  }[];
}

const getImageIcon = (src: string, marginLeft?: string, size?: string) => (
  <img
    alt="icon"
    src={src}
    width={size || '20px'}
    height={size || '20px'}
    style={{ marginLeft: marginLeft || '8px', color: '#091E42' }}
  />
);

const SelectInvoice = (props: SelecteOrderProps) => {
  const {
    placeholder,
    value,
    onChange,
    onOpenDropDown,
    startAdornment,
    isLoading,
    optionList,
  } = props;
  const { theme } = React.useContext(ThemeContext);
  const [selectedOption, setPersonName] = React.useState<string[]>(value);

  const handleChange = (event: SelectChangeEvent<typeof selectedOption>) => {
    const {
      target: { value: selectedValue },
    } = event;
    console.log('🚀 ~ handleChange ~ value:', selectedValue);

    const option: string[] = [...selectedOption];

    for (let i = 0; i < optionList.length; i++) {
      if (selectedValue.includes(optionList[i]?.id?.toString())) {
        option.push(optionList[i].name);
      }
    }
    let singleValue = '';
    if (typeof selectedValue === 'string') {
      singleValue = optionList.filter(
        (item) => item?.id?.toString() === selectedValue
      )[0].name;
    }

    onChange(
      typeof selectedValue === 'string'
        ? selectedValue.split(',')
        : selectedValue
    );

    setPersonName(
      typeof selectedValue === 'string' ? singleValue.split(',') : option
    );
  };

  useEffect(() => {
    const option: string[] = [...selectedOption];

    for (let i = 0; i < optionList.length; i++) {
      if (value.includes(optionList[i]?.id?.toString())) {
        option.push(optionList[i].name);
      }
    }

    setPersonName(value.length === 1 ? value[0].split(',') : option);
    console.log("🚀 ~ useEffect ~ option:", option)
  }, [value]);

  const ITEM_HEIGHT = 80;
  const ITEM_PADDING_TOP = 8;
  const MenuProps = {
    PaperProps: {
      style: {
        maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
        width: 250,
      },
    },
  };

  return (
    <FormControl size="small" hiddenLabel>
      <Select
        multiple
        displayEmpty
        size="small"
        style={{ paddingLeft: '4px' }}
        sx={{
          '.MuiOutlinedInput-notchedOutline': {
            borderColor: '#626F86',
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: 'none',
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            border: '1px solid #33A7E8',
          },
        }}
        value={selectedOption}
        onChange={(e) => handleChange(e)}
        onOpen={() => {
          onOpenDropDown && onOpenDropDown();
        }}
        input={
          <OutlinedInput
            startAdornment={
              startAdornment && (
                <InputAdornment position="start">
                  {startAdornment}
                </InputAdornment>
              )
            }
          />
        }
        renderValue={(selected) => {
          if (selected.length === 0) {
            return (
              <span
                style={{
                  ...theme.fontConfig.regular,
                  fontSize: '14px',
                  color: '#091E42',
                }}
              >
                {placeholder}
              </span>
            );
          }

          return (
            <span
              style={{
                ...theme.fontConfig.regular,
                fontSize: '14px',
                color: '#091E42',
              }}
            >
              {' '}
              {selected.join(', ')}{' '}
            </span>
          );
        }}
        MenuProps={MenuProps}
        inputProps={{ 'aria-label': 'Without label' }}
      >
        {isLoading ? (
          <MenuItem disabled value="">
            <CircularProgress size={24} />
          </MenuItem>
        ) : (
          optionList.map((item) => (
            <MenuItem key={item?.id?.toString()} value={item?.id?.toString()}>
              {getImageIcon(
                selectedOption.includes(item.name)
                  ? SHARED_SVGS.CheckBoxZonoBlue
                  : SHARED_SVGS.UncheckedBox,
                '0px',
                '14px'
              )}
              <div
                style={{
                  marginLeft: '10px',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <span
                  style={{
                    ...theme.fontConfig.regular,
                    fontSize: '14px',
                    color: '#1D1D22',
                  }}
                >
                  {item.name}
                </span>
                <div>
                  <span
                    style={{
                      ...theme.fontConfig.regular,
                      fontSize: '12px',
                      color: '#808285',
                      marginRight: '6px',
                    }}
                  >
                    Date: {item.date}
                  </span>
                  <span
                    style={{
                      ...theme.fontConfig.regular,
                      fontSize: '12px',
                      color: '#808285',
                    }}
                  >
                    Order Value: {item.orderValue}
                  </span>
                </div>
              </div>
            </MenuItem>
          ))
        )}
      </Select>
    </FormControl>
  );
};

export default SelectInvoice;
