import React, { useEffect, useState } from 'react';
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
    startAdornment,
    placeholder,
    onChange,
    value,
    optionList,
    isLoading,
    onOpenDropDown,
  } = props;
  const { theme } = React.useContext(ThemeContext);
  const [selectedOption, setSelectedOption] = useState<string[]>(value);
  const [selectedIds, setSelectedIds] = React.useState<string[]>(value);

  const handleChange = (event: SelectChangeEvent<typeof selectedIds>) => {
    const {
      target: { value },
    } = event;

    //@ts-ignore
    if (selectedIds.includes(value)) {
      setSelectedOption([]);
      onChange([]);
    } else {
      onChange(typeof value === 'string' ? value.split(',') : value);
      setSelectedIds(typeof value === 'string' ? value.split(',') : value);
    }
  };

  useEffect(() => {
    const option = optionList
      .filter((item) => selectedIds.includes(item.id))
      .map((key) => key.name || 'NA');
    setSelectedOption(option);
  }, [selectedIds]);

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
        multiple={false}
        displayEmpty
        size="small"
        value={selectedIds}
        onOpen={() =>
          optionList.length === 0 && onOpenDropDown && onOpenDropDown()
        }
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
        onChange={handleChange}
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
        renderValue={() => {
          if (selectedOption.length === 0) {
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
              {selectedOption.join(', ')}{' '}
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
            <MenuItem key={item.id} value={item.id}>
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
                    Invoice Value: {item.orderValue}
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
