import React, { useContext, useState } from 'react';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import Icon from 'react-native-easy-icon';
import { ThemeContext } from '@zonofi/shared';
import dayjs from 'dayjs';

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
   * Provide the placeholder text for the date picker.
   */
  placeholder?: string;
  /**
   * Callback function to be called on change of the date.
   */
  onChange: (val: any) => void;
  /**
   * Provide value for the date picker.
   */
  value: string;
  /**
   * Proivde true to make date picker disable. By default false value is given.
   */
  disabled?: boolean;
  /**
   * Provide this value to disable the past. By default false value is given
   */
  disablePast?: boolean;
  /**
   * Indicates whether the date picker field has an error. If true, the date picker field will be displayed in an error state.
   * By defalut false value is given
   */
  error?: boolean;
  /**
   * Minimal selectable date.
   */
  minDate?: any;
}

const DatePickers = (props: DatePickerProps) => {
  const {
    label,
    isRequired = false,
    onChange,
    placeholder,
    value,
    disabled = false,
    disablePast = false,
    error = false,
    minDate,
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
        label={label}
        format="DD-MM-YYYY"
        disablePast={disablePast}
        minDate={minDate}
        open={open}
        onClose={() => setOpen(false)}
        onChange={(value) => onChange(value)}
        value={ value ? dayjs(value) : null}
        slotProps={{
          textField: {
            onClick: () => {
              setOpen(true);
            },
            placeholder: placeholder,
            disabled: disabled,
            required: isRequired,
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
                  display: 'block !important',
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
              placeholder: placeholder,
              error: error,
              sx: {
                height: '44px',
                width: '319px',
                paddingLeft: '10px',
              },
            },
          },
        }}
      />
    </LocalizationProvider>
  );
};

export default DatePickers;
