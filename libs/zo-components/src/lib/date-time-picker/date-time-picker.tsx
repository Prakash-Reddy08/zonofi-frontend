import React, { useState, useEffect } from 'react';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import dayjs from 'dayjs';
import './zo-date-picker.scss';
import { InputAdornment, Box, Divider } from '@mui/material';
import { SHARED_SVGS } from '@zonofi/shared';

interface DateTimePickerProps {
  title?: string;
  label: string;
  isRequired?: boolean;
  placeholder?: string;
  onChange: (val: any) => void;
  value: string | dayjs.Dayjs | null;
  disabled?: boolean;
  disablePast?: boolean;
  error?: boolean;
  minDate?: any;
  startAdornment?: React.JSX.Element;
  endAdornment?: React.JSX.Element;
  dateFeildStyleProps?: React.CSSProperties;
  inputFieldProps?: React.CSSProperties;
  containerFieldProps?: React.CSSProperties;
}

export const ZoDateTimePicker = (props: DateTimePickerProps) => {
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
    containerFieldProps,
  } = props;
  const [open, setOpen] = useState(false);

  const [isFocused, setIsFocused] = useState(false);

  const [tempValue, setTempValue] = useState<dayjs.Dayjs | null>(
    value ? dayjs(value) : null
  );

  useEffect(() => {
    setTempValue(value ? dayjs(value) : null);
  }, [value]);

  const inputFeildStyleContainer = {
    fontSize: '14px',
    color: `${value ? '#091E42' : '#8f8f8f'}`,
    caretColor: 'transparent',
    cursor: 'pointer',
    ...inputFieldProps,
  };

  const handleClearDate = () => {
    setTempValue(null);
    onChange(null);
    setOpen(false);
  };

  const handleAccept = () => {
    onChange(tempValue);
    setOpen(false);
  };

  const handleCancel = () => {
    setTempValue(value ? dayjs(value) : null);
    setOpen(false);
  };

  const DateTimeAdornment = ({ value }: { value: dayjs.Dayjs | null }) => {
    const date = value ? value.format('DD/MM/YYYY') : 'DD/MM/YYYY';
    const time = value ? value.format('hh:mm A') : 'HH:MM';

    return (
      <InputAdornment position="start">
        <Box sx={{ display: 'flex', alignItems: 'center', width: 156 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <img src={SHARED_SVGS.CalendarIcon} alt="" />
            <span className="primary-font-regular">{date}</span>
          </Box>

          <Divider orientation="vertical" flexItem sx={{ mx: 2, height: 24 }} />

          <Box
            sx={{ display: 'flex', alignItems: 'center', gap: 1, width: 119 }}
          >
            <img src={SHARED_SVGS.TimeIcon} alt="" />
            <span className="primary-font-regular">{time}</span>
          </Box>
        </Box>
      </InputAdornment>
    );
  };

  const CustomActionBar = ({ onAccept, onCancel }: any) => (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        padding: '8px 16px',
        borderTop: '1px solid #e0e0e0',
      }}
    >
      <div
        onClick={handleClearDate}
        className="primary-font-semibold"
        style={{
          color: '#4481B4',
          fontSize: 14,
          textAlign: 'center',
          textDecorationLine: 'underline',
          cursor: 'pointer',
          lineHeight: '30px',
        }}
      >
        Clear
      </div>

      <div>
        <button
          className="primary-font-semibold"
          onClick={onCancel}
          style={{
            marginRight: 12,
            width: 62,
            height: 32,
            borderRadius: 6,
            fontSize: 14,
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: '#82807f',
          }}
        >
          Cancel
        </button>
        <button
          onClick={onAccept}
          className="primary-font-semibold"
          style={{
            background: '#32A7E8',
            border: 'none',
            color: '#fff',
            cursor: 'pointer',
            fontSize: '14px',
            width: 62,
            height: 32,
            borderRadius: 3,
          }}
        >
          Done
        </button>
      </div>
    </div>
  );

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <div className="zoDatePicker font-regular" style={{ width: '100%' }}>
        {title && (
          <span
            className={`input_text__title ${
              error
                ? 'input_text__error'
                : isFocused
                  ? 'input_text__focused'
                  : ''
            }`}
          >
            {title}
            {isRequired && <span className="input_text__asterisk">*</span>}
          </span>
        )}

        <DateTimePicker
          label={label}
          format="DD-MM-YYYY HH:mm"
          disabled={disabled}
          disablePast={disablePast}
          minDate={minDate}
          open={!disabled && open}
          onClose={() => {
            setOpen(false);
            handleCancel();
          }}
          sx={{
            '& .MuiOutlinedInput-root': {
              ...(containerFieldProps ? containerFieldProps : {}),
              borderRadius: '6px',
              '& fieldset': {
                borderColor: isFocused ? '#32a7e8' : '#D9D9D9',
                borderWidth: '1px',
                borderRadius: '6px',
              },
              '&.Mui-focused fieldset': {
                borderColor: '#32a7e8',
                borderWidth: '1px',
                borderRadius: '6px',
              },
            },
          }}
          onAccept={handleAccept}
          onChange={(val) => setTempValue(val)}
          closeOnSelect={false}
          value={tempValue}
          slots={{ actionBar: CustomActionBar }}
          slotProps={{
            popper: {
              sx: {
                zIndex: 1600300,
              },
            },
            textField: {
              onClick: () => setOpen(true),
              placeholder,
              disabled,
              required: isRequired,
              InputLabelProps: {
                className: 'primary-font-regular',
                style: {
                  color: `${value || open ? '#091E42' : '#BFC0C2'}`,
                  ...(value || open ? {} : { marginTop: -10 }),
                },
              },
              // inputProps: {
              //   className: 'primary-font-regular',
              //   sx: {
              //     '&::placeholder': {
              //       color: `${open ? '#091E42' : '#BFC0C2'}`,
              //       opacity: 1,
              //       fontSize: '14px',
              //       fontFamily: 'Segoe-UI-VF',
              //     },
              //   },
              //   style: inputFeildStyleContainer,
              // },

              InputProps: {
                startAdornment: (
                  <DateTimeAdornment value={value ? dayjs(value) : null} />
                ),
                endAdornment: null,
                error,
                style: {
                  color: 'transparent',
                  caretColor: 'transparent',
                  pointerEvents: 'none',
                  cursor: 'pointer',
                },
                sx: {
                  height: '38px',
                  // ...dateFeildStyleProps,
                },
              },
            },
          }}
        />
      </div>
    </LocalizationProvider>
  );
};
