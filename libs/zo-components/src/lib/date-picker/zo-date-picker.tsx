import React, { useContext, useState } from 'react';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import dayjs from 'dayjs';
import './zo-date-picker.scss';

interface DatePickerProps {
  /**
   * Provide the label of date picker.
   */
  title?: string;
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
   * Props to customize the appearance of the Date field.
   * By default width:100% and height= 32px is given`
   */
  dateFeildStyleProps?: React.CSSProperties;
  /**
   * Additional HTML attributes to be spread onto the input element.
   */
  inputFieldProps?: React.CSSProperties;
}

export const ZoDatePicker = (props: DatePickerProps) => {
  const {
    label,
    title,
    isRequired = false,
    onChange,
    placeholder,
    value,
    disabled = false,
    disablePast = false,
    error = false,
    minDate,
    startAdornment,
    endAdornment,
    dateFeildStyleProps,
    inputFieldProps,
  } = props;
  const [open, setOpen] = useState(false);

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [isFocused, setIsFocused] = useState(false);

  const inputFeildStyleContainer = {
    ...theme.fontConfig.regular,
    fontSize: '14px',
    color: `${value ? '#091E42' : '#BFC0C2'}`,
    caretColor: 'transparent',
    cursor: 'pointer',
    ...inputFieldProps,
  };
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <div className="zoDatePicker">
        {title && (
          <span
            className="datepicker_title"
            style={{
              color: isFocused ? '#33A7E8' : '#091E42', // Blue on focus, gray otherwise
            }}
          >
            {title}
          </span>
        )}
        <DatePicker
          label={label}
          format="DD-MM-YYYY"
          disabled={disabled}
          disablePast={disablePast}
          minDate={minDate}
          open={!disabled && open}
          onClose={() => setOpen(false)}
          sx={{
            '& .MuiOutlinedInput-root': {
              '& fieldset': {
                borderColor: '#D9D9D9',
                borderWidth: '1px',
                borderRadius: '6px',
              },
              '&.Mui-focused fieldset': {
                borderColor: '#33A7E8',
                borderWidth: '1px',
                borderRadius: '6px',
              },
            },
          }}
          onChange={(value) => onChange(value)}
          value={value ? dayjs(value) : null}
          slotProps={{
            textField: {
              onClick: () => {
                setOpen(true);
              },
              onFocus: () => setIsFocused(true), // Set focus state
              onBlur: () => setIsFocused(false), // Reset focus state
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
                    // color: `${open ? '#091E42' : '#BFC0C2'}`,
                    color: `${isFocused ? '#091E42' : '#BFC0C2'}`,
                    opacity: 1,
                    fontSize: '16px',
                    fontFamily: 'Segoe-UI',
                    display: 'block !important',
                  },
                },
                style: inputFeildStyleContainer,
              },
              InputProps: {
                startAdornment: startAdornment && startAdornment,
                endAdornment: endAdornment && endAdornment,
                placeholder: placeholder,
                error: error,
                sx: {
                  height: '42px',
                  ...dateFeildStyleProps,
                },
              },
            },
          }}
        />
      </div>
    </LocalizationProvider>
  );
};