import React from 'react';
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
  value: string;
  onChange: (val: number | string) => void;
  onOpenDropDown?: () => void;
  startAdornment?: React.JSX.Element;
  isLoading?: boolean;
  optionList: {
    id: number;
    name: string | undefined;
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

const SelecteOrder = (props: SelecteOrderProps) => {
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
  const [selectedOption, setPersonName] = React.useState<string>(value);

  const handleChange = (event: SelectChangeEvent<typeof selectedOption>) => {
    const {
      target: { value },
    } = event;

    const option =
        optionList.filter((item) => item.id === parseInt(value))[0].name || '';

    if (option === selectedOption) {
      setPersonName('');
      onChange('');
    } else {
      onChange(parseInt(value));
      // const option =
      //   optionList.filter((item) => item.id === parseInt(value))[0].name || '';
      setPersonName(option);
    }
  };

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
          optionList.length === 0 && onOpenDropDown && onOpenDropDown();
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
              {selectedOption}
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
            <MenuItem key={item.id.toString()} value={item.id.toString()}>
              {getImageIcon(
                selectedOption === item.name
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

export default SelecteOrder;
