import React from 'react';
import { InputAdornment, TextField } from '@mui/material';
import { useInput } from '@zonofi/shared';
import { isNaN, isUndefined } from 'lodash';
import { textInputValidate, ValidationRule } from '@zonofi/common';

interface LoginFormInputFieldProps {
  label: string;
  initialValue: string;
  prefix: string;
  maxLength?: number;
  validationRules: ValidationRule[];
  onValidate: (isValid: boolean, text: string) => void;
  onSubmitEditing: () => void;
}

// Currently created this as new component, later would be replaced with a common input component - Reworked required ~ Shahbaz
export const LoginFormInputField: React.FC<LoginFormInputFieldProps> = ({
  label,
  initialValue,
  prefix,
  maxLength,
  validationRules,
  onValidate,
  onSubmitEditing,
}) => {
  const { checkValue } = useInput();
  const validate = (isValid: boolean, text: string) => {
    if (!isUndefined(onValidate)) {
      const checkMobile =
        !isNaN(Number(text[0])) === true ? text.slice(0, 10) : text;
      //   setText(checkMobile);
      onValidate(isValid, checkMobile);
    }
  };
  return (
    <TextField
      label={label}
      value={initialValue}
      prefix={prefix}
      name={'login-input'}
      inputProps={{
        maxLength: maxLength,
        style: {
          fontSize: 18,
        },
      }}
      InputProps={{
        startAdornment: prefix ? (
          <InputAdornment position="start">{prefix}</InputAdornment>
        ) : null,
      }}
      onChange={(e) => {
        const text = e?.target?.value;
        const phone = text.match(/\d+/g) || [];
        let number = phone[0] || '';
        if (number.length >= 10) {
          number = number.substring(0, 10);
        }
        const text_ = label === 'Mobile Number*' ? number : text;

        checkValue(
          text_,
          undefined,
          undefined,
          () => {},
          undefined,
          [...validationRules, textInputValidate],
          [],
          () => {},
          validate
        );
      }}
      onKeyDown={(e) => {
        if (e?.key === 'Enter') {
          onSubmitEditing();
        }
      }}
      sx={{
        m: 1,
        width: 370,
        '& label.Mui-focused': {
          color: '#000000ab',
        },
        '& .MuiInput-underline:after': {
          borderBottomColor: '#0000003b',
        },
        '& .MuiOutlinedInput-root': {
          '&.Mui-focused fieldset': {
            borderColor: '#0000003b',
          },
        },
      }}
    />
  );
};
