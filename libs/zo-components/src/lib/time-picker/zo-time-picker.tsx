import React, { useContext, useRef, useState } from 'react';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import dayjs, { Dayjs } from 'dayjs';

interface TimePickerProps {
  /**
   * Provide the label of time picker.
   */
  label: string;
  /**
   * Time picker is required or not (default: false).
   */
  isRequired?: boolean;
  /**
   * Provide the placeholder text for the time picker.
   */
  placeholder?: string;
  /**
   * Callback function to be called on change of the time.
   */
  onChange: (val: any) => void;
  /**
   * Provide value for the time picker.
   */
  value: string;
  /**
   * Provide true to make time picker disabled. By default false value is given.
   */
  disabled?: boolean;
  /**
   * Indicates whether the time picker field has an error. If true, the time picker field will be displayed in an error state.
   */
  error?: boolean;
  /**
   * An element to display at the start of the input field.
   */
  startAdornment?: React.JSX.Element;
  /**
   * An element to display at the end of the input field.
   * Example: An icon or text.
   */
  endAdornment?: React.JSX.Element;
  /**
   * Props to customize the appearance of the Time field.
   * By default width: 100% and height = 32px is given.
   */
  timeFieldStyleProps?: React.CSSProperties;
  /**
   * Additional HTML attributes to be spread onto the input element.
   */
  inputFieldProps?: React.CSSProperties;
}

export const ZoTimePicker = (props: TimePickerProps) => {
  const {
    label,
    isRequired = false,
    onChange,
    placeholder,
    value,
    disabled = false,
    error = false,
    startAdornment,
    endAdornment,
    timeFieldStyleProps,
    inputFieldProps,
  } = props;

  const [open, setOpen] = useState(false);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const inputFieldStyleContainer = {
    ...theme.fontConfig.regular,
    fontSize: '14px',
    color: `${value ? '#091E42' : '#8f8f8f'}`,
    caretColor: 'transparent',
    cursor: 'pointer',
    ...inputFieldProps,
  };

console.log('value', value)
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <TimePicker
        label={label}
        disabled={disabled}
        open={!disabled && open}
        onClose={() => setOpen(false)}
        onChange={(time: Dayjs | null) => onChange(time)}
        value={value ? dayjs(value) : null}
        ampm={true} // Support for AM/PM time format
        sx={{
          '& .MuiOutlinedInput-root': {
            '& fieldset': {
              borderColor: '#dcdcdc', // Default border color
              borderWidth: '1px',
              borderRadius: '6px',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#dcdcdc', // Border color when focused
              borderWidth: '1px',
              borderRadius: '6px',
            },
          },
        }}
        slotProps={{
          textField: {
            onClick: () => setOpen(true),
            placeholder: placeholder,
            disabled: disabled,
            required: isRequired,
            InputLabelProps: {
              style: {
                ...theme.fontConfig.regular,
                color: `${value || open ? '#091E42' : '#BFC0C2'}`,
                ...((value || open) ? {} : {marginTop: -10})
              },
            },
            inputProps: {
              sx: {
                '&::placeholder': {
                  color: `${open ? '#091E42' : '#BFC0C2'}`,
                  opacity: 1,
                  fontSize: '14px',
                  fontFamily: 'Segoe-UI',
                  display: 'block !important',
                },
              },
              style: inputFieldStyleContainer,
            },
            InputProps: {
              startAdornment: startAdornment && startAdornment,
              endAdornment: endAdornment && endAdornment,
              placeholder: placeholder,
              error: error,
              sx: {
                height: '38px',
                ...timeFieldStyleProps,
              },
            },
          },
        }}
      />
    </LocalizationProvider>
  );
};
