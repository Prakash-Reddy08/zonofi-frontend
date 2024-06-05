import React, { useContext, useState } from 'react';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import Icon from 'react-native-easy-icon';
import { ThemeContext } from '@zonofi/shared';

interface DatePickerProps {
  /**
   * Provide the label of date picker.
   */
  label: string;
  /**
   * Date picker is reqired of not (by default isRequired: false).
   */
  isRequired?: boolean;
  /**
   * Provide the placeholder text. (by default 'DD/MM/YYYY' wil be shown).
   */
  placeholder?: string;
  /**
   * Callback function to be called on change of the date.
   */
  onChange: (val: any) => void;
  /**
   * Provide value for the date picker.
   */
  value?: string;
}

const DatePickers = (props: DatePickerProps) => {
  const {
    label,
    isRequired = false,
    onChange,
    placeholder = 'DD/MM/YYYY',
    value,
  } = props;
  const [open, setOpen] = useState(false);
  const CalenderIcon = (
    <Icon
      type={'evilicon'}
      name={'calendar'}
      size={30}
      color={`${open || value ? '#091E42' : '#BFC0C2'}`}
    />
  );

  const DonwIcon = (
    <Icon
      type={'font-awesome'}
      name={open ? 'sort-up' : 'sort-down'}
      size={12}
      color={`${open || value ? '#091E42' : '#BFC0C2'}`}
    />
  );

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DatePicker
        label={label + `${isRequired ? '*' : ''}`}
        format="DD/MM/YYYY"
        open={open}
        onClose={() => setOpen(false)}
        onChange={(value) => onChange(value)}
        slotProps={{
          textField: {
            onClick: () => {
              setOpen(true);
            },
            placeholder: placeholder,
            InputLabelProps: {
              style: {
                ...theme.fontConfig.regular,
                color: `${value || open ? '#091E42' : '#BFC0C2'}`,
              },
            },
            inputProps: {
              sx: {
                '&::placeholder': {
                  color: `${open ? '#091E42' : '#BFC0C2'}`,
                  opacity: 1,
                  fontSize: '14px',
                },
              },
              style: {
                ...theme.fontConfig.regular,
                fontSize: '14px',
                color: `${value ? '#091E42' : '#BFC0C2'}`,
                caretColor: 'transparent',
                cursor: 'pointer',
              },
            },
            InputProps: {
              startAdornment: CalenderIcon,
              endAdornment: DonwIcon,
              required: isRequired,
              sx: { height: '44px', width: '319px', paddingLeft: '10px' },
            },
          },
        }}
      />
    </LocalizationProvider>
  );
};

export default DatePickers;
