import * as React from 'react';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { InputAdornment, OutlinedInput } from '@mui/material';

interface DropDownProps {
  placeholder: string;
  value: string[];
  onChange: (val: any) => void;
  startAdornment?: React.JSX.Element;
}

const getImageIcon = (src: string, marginLeft?: string, size?: string) => {
  return (
    <img
      alt="icon"
      src={src}
      width={size || '20px'}
      height={size || '20px'}
      style={{ marginLeft: marginLeft || '8px', color: '#091E42' }}
    />
  );
};

const DropDown = (props: DropDownProps) => {
  const { startAdornment, placeholder, onChange, value } = props;
  const { theme } = React.useContext(ThemeContext);
  const [personName, setPersonName] = React.useState<string[]>(value);

  const handleChange = (event: SelectChangeEvent<typeof personName>) => {
    const {
      target: { value },
    } = event;
    onChange(typeof value === 'string' ? value.split(',') : value);
    setPersonName(typeof value === 'string' ? value.split(',') : value);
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

  const names = [
    'Oliver Hansen',
    'Van Henry',
    'April Tucker',
    'Ralph Hubbard',
    'Omar Alexander',
    'Carlos Abbott',
    'Miriam Wagner',
    'Bradley Wilkerson',
    'Virginia Andrews',
    'Kelly Snyder',
  ];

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
        value={personName}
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
        <MenuItem disabled value="">
          <span
            style={{
              ...theme.fontConfig.regular,
              fontSize: '14px',
              color: '#091E42',
            }}
          >
            {placeholder}
          </span>
        </MenuItem>
        {names.map((name) => (
          <MenuItem key={name} value={name}>
            {getImageIcon(
              personName.indexOf(name) > -1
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
                  fontSize: '12px',
                  color: '#1D1D22',
                }}
              >
                {name}
              </span>
              <span
                style={{
                  ...theme.fontConfig.regular,
                  fontSize: '10px',
                  color: '#808285',
                }}
              >
                {name}
              </span>
            </div>
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default DropDown;
