import {
  FormHelperTextProps,
  InputLabelProps,
  TextField,
  TextFieldVariants,
} from '@mui/material';
import React, {
  CSSProperties,
  InputHTMLAttributes,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import './zo-input-text.scss';
import { SHARED_SVGS } from '@zonofi/shared';
import _ from 'lodash';
import {
  getCurrencySign,
  getPhoneMaxLength,
  getPhoneMinLength,
  splitPhoneNumber,
} from '@zonofi/common';
import { CountryCodeSelector } from './country-code-selector';
import { i18nService } from '@zonofi/i18n';

type InputVariants = 'default' | 'currency' | 'phone';

export interface InputTextProps {
  /**
   * Provide the title for the input text. The text should be displayed top of the input feild
   */
  title?: string;
  /**
   * The label text displayed above the input field.
   */
  label?: string;
  /**
   * The current value of the input field.
   * This should be controlled by the parent component.
   */
  value?: string | any;
  /**
   * Indicates whether the input field is required. If true, the field must be filled out before form submission. (By default value is false)
   */
  required?: boolean;
  /**
   * The variant/style of the input field. Possible values could include "outlined", "filled", "standard"
   */
  varient?: TextFieldVariants;
  /**
   * The default value of the input field.
   * This value is used when the component is first rendered.
   */
  defaultValue?: string;
  /**
   * Show Input Prefix Icon
   */
  showIcon?: boolean;
  /**
   * Disable input
   */
  disabled?: boolean;
  /**
   * The name attribute of the input field. This is used to identify the input field.
   */
  name: string;
  /**
   * The placeholder text displayed inside the input field when it is empty.
   */
  placeholder?: string;
  /**
   * The helper text displayed below the input field.
   * This can be used to provide additional information to the user.
   */
  helperText?: string;
  /**
   * An element to display at the start of the input field.
   */
  startAdornment?: React.JSX.Element | any;
  /**
   * An element to display at the end of the input field.
   * Example: An icon or text.
   */
  endAdornment?: React.JSX.Element;
  /**
   * Indicates whether the input field has an error.
   * If true, the input field will be displayed in an error state.
   */
  error?: boolean;
  /**
   * The text direction of the input field content.
   * Possible values could be "ltr" (left-to-right) or "rtl" (right-to-left).
   * By default left-to-right
   */
  textDirection?: 'ltr' | 'rtl';
  /**
   * Function to handle changes to the input field.
   * This function is called with the event whenever the input value changes.
   */
  onBlur: (val: string) => void;
  /**
   * Props to customize the appearance and behavior of the helper text.
   * Example: `{ color: 'primary' }`
   */
  helperTextProps?: FormHelperTextProps;
  /**
   * Props to customize the appearance of the Text field.
   * By default width:100% and height= 44px is given`
   */
  textFeildStyleProps?: CSSProperties;
  /**
   * Additional HTML attributes to be spread onto the input element.
   */
  inputFieldProps?: InputHTMLAttributes<HTMLInputElement>;
  /**
   * Props to customizw the appearance of the label of the text field.
   */
  customZoInputContainerStyle?: CSSProperties;
  inputLabelProps?: InputLabelProps;
  /**
   * Any additional elements or components to be rendered within this component.
   * Example: Custom buttons or additional inputs.
   */
  children?: React.JSX.Element;
  /**
   * Key for the input text feild.
   */
  key?: number | string;
  /**
   * Ref for the input feild
   */
  ref?: any;
  /**
   *  Keydown handler useful for keyboard handler
   */
  onKeyDown?: (
    e: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>,
    value: string
  ) => any;
  /**
   * Should Input be focused
   */
  focusInput?: boolean;
  /**
   *
   */
  onFocus?: (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement, Element>
  ) => any;
  /**
   * Color for input border
   */
  borderColor?: string;
  inputType?: 'string' | 'number' | 'password';
  customZoInputContainerTitle?: React.CSSProperties;
  extraTitle?: React.JSX.Element;
  extraDescription?: React.JSX.Element;
  min?: number;
  max?: number;
  maxLength?: number;
  containerStyles?: CSSProperties;
  inputStyles?: CSSProperties;

  inputVariant?: InputVariants;
}

export const ZoInputText: React.FC<InputTextProps> = ({
  label,
  value,
  startAdornment,
  name,
  endAdornment,
  placeholder,
  onBlur,
  required = false,
  varient = 'outlined',
  defaultValue,
  showIcon = false,
  disabled = false,
  helperText = '',
  helperTextProps,
  children,
  textDirection,
  error = false,
  textFeildStyleProps,
  inputFieldProps,
  key,
  ref: externalRef,
  onKeyDown,
  focusInput = false,
  onFocus,
  borderColor,
  inputLabelProps,
  title,
  inputType = 'string',
  customZoInputContainerStyle,
  customZoInputContainerTitle,
  extraTitle,
  extraDescription,
  min,
  max,
  maxLength,
  containerStyles,
  inputStyles,
  inputVariant = 'default',
}) => {
  const internalRef = useRef<HTMLInputElement>(null);
  const ref = externalRef || internalRef;
  const isInternalChange = useRef(false);

  const [val, setVal] = useState<string | number | null>(
    inputType === 'number' && value ? Number(value) : value || ''
  );
  const [isFocused, setIsFocused] = useState(false);
  const [currentCountryCode, setCurrentCountryCode] = useState<
    string | undefined
  >();
  const [phoneError, setPhoneError] = useState<string>('');

  const effectiveMaxLength = useMemo(() => {
    if (inputVariant === 'phone') {
      return getPhoneMaxLength();
    }
    return maxLength;
  }, [inputVariant, maxLength]);

  useEffect(() => {
    setVal(inputType === 'number' && value ? Number(value) : value || '');
  }, [value, inputType]);

  useEffect(() => {
    if (focusInput) {
      ref?.current?.focus();
    } else {
      ref?.current?.blur();
    }
  }, [focusInput]);

  useEffect(() => {
    if (inputVariant === 'phone') {
      if (isInternalChange.current) {
        isInternalChange.current = false;
        return;
      }
      const initialValue = (value ?? '') as string;
      const phoneData = splitPhoneNumber(initialValue);

      // Store country code separately
      const dialCode = phoneData.dialCode || '';
      if (dialCode && dialCode !== currentCountryCode) {
        setCurrentCountryCode(dialCode);
      } else {
        setCurrentCountryCode(i18nService.getCurrentDialCode());
      }

      // Store only phone number in val
      const newPhone = phoneData.phone || '';
      if (val !== newPhone) {
        setVal(newPhone);
      }
    }
  }, [inputVariant, value, currentCountryCode]);

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const inputValue = e.target.value;
      isInternalChange.current = true;

      // Clear phone error when user starts typing
      if (inputVariant === 'phone' && phoneError) {
        setPhoneError('');
      }

      if (inputType === 'number') {
        if (inputValue === '') {
          setVal('');
          return;
        }

        if (!/^\d+$/.test(inputValue)) return;

        const maxLen =
          inputVariant === 'phone' ? getPhoneMaxLength() : effectiveMaxLength;

        if (!_.isUndefined(maxLen) && inputValue.length > maxLen) return;

        const numericValue = Number(inputValue);

        if (!_.isUndefined(min) && numericValue < min) {
          setVal(min);
          return;
        }

        if (!_.isUndefined(max) && numericValue > max) {
          setVal(max);
          return;
        }

        setVal(numericValue);
      } else {
        setVal(inputValue);
      }
    },
    [inputVariant, phoneError, inputType, effectiveMaxLength, min, max]
  );

  const handleBlur = useCallback(
    (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(false);

      if (inputVariant === 'phone') {
        const phoneNumber = String(val).trim();

        // Validate phone number length using country-specific limits
        if (phoneNumber) {
          const minLength = getPhoneMinLength();
          const maxLength = getPhoneMaxLength();

          if (phoneNumber.length < minLength) {
            setPhoneError(`Phone number must be at least ${minLength} digits`);
            // Don't update the parent with incomplete number
            return;
          }

          if (phoneNumber.length > maxLength) {
            setPhoneError(`Phone number cannot exceed ${maxLength} digits`);
            return;
          }
        }

        // Clear any previous error
        setPhoneError('');

        // Only send to parent if valid
        if (phoneNumber) {
          const codeWithoutPlus = currentCountryCode?.replace(/^\+/, '');
          onBlur(`${codeWithoutPlus}${phoneNumber}`);
        } else {
          onBlur('');
        }
        isInternalChange.current = false;
      } else {
        onBlur(e?.target?.value);
      }
    },
    [onBlur, inputVariant, currentCountryCode, val]
  );

  const handleFocus = useCallback(
    (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(true);
      // Clear phone error when focusing
      if (inputVariant === 'phone' && phoneError) {
        setPhoneError('');
      }
      onFocus?.(e);
    },
    [onFocus, inputVariant, phoneError]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      onKeyDown?.(e, ref?.current?.value || '');
    },
    [onKeyDown, ref]
  );

  const handleCountryCodeChange = useCallback(
    (code: string) => {
      setCurrentCountryCode(code);
      setPhoneError(''); // Clear error when country code changes
      // Always pass full phone number with country code
      setVal('');
      onBlur('');
    },
    [onBlur]
  );

  // Memoize merged input styles
  const getPrefix = useCallback(() => {
    if (inputVariant === 'currency') {
      return (
        <span className="custom-adornment-class">{getCurrencySign()}</span>
      );
    }
    if (inputVariant === 'phone') {
      return (
        <span className="custom-adornment-class">
          <CountryCodeSelector
            initial={currentCountryCode}
            disabled={disabled}
            onChange={handleCountryCodeChange}
          />
        </span>
      );
    }
    if (startAdornment) {
      return <span className="custom-adornment-class">{startAdornment}</span>;
    }
    return undefined;
  }, [
    inputVariant,
    currentCountryCode,
    disabled,
    startAdornment,
    handleCountryCodeChange,
  ]);

  const mergedStyles = useMemo(
    () => ({
      height: 'auto',
      padding: '10px 0px',
      fontSize: '16px',
      fontFamily: 'Segoe-UI-VF',
      outline: 'none',
      zIndex: 99,
      borderRadius: 6,
      ...(inputFieldProps?.style || {}),
    }),
    [inputFieldProps?.style]
  );

  const inputProps = useMemo(
    () => ({
      style: {
        paddingLeft: 12,
        paddingRight: 12,
        fontSize: 16,
        fontFamily: 'Segoe-UI-VF',
        ...(inputStyles || {}),
      },
      startAdornment: getPrefix(),
      endAdornment:
        inputVariant === 'phone' ? (
          <span className="phone-number primary-font-regular">
            {String(val).length}/{getPhoneMaxLength()}
          </span>
        ) : (
          endAdornment || undefined
        ),
      maxLength,
    }),
    [inputStyles, getPrefix, inputVariant, val, endAdornment, maxLength]
  );

  // Determine effective error state and helper text
  const hasError = error || !!phoneError;
  const effectiveHelperText = phoneError || helperText;

  return (
    <div
      className="input_text font-regular"
      style={{ ...customZoInputContainerStyle }}
    >
      <span className="zo-input-text-container">
        {title && (
          <span
            className={`input_text__title ${
              hasError
                ? 'input_text__error'
                : isFocused
                  ? 'input_text__focused'
                  : ''
            }`}
            style={{
              ...customZoInputContainerTitle,
            }}
          >
            {title}
            {required && <span className="input_text__asterisk">*</span>}
          </span>
        )}
        {extraTitle && <span>{extraTitle}</span>}
      </span>
      {extraDescription && <div>{extraDescription}</div>}
      <TextField
        label={label}
        value={val}
        key={key}
        inputRef={ref}
        defaultValue={defaultValue}
        name={name}
        error={hasError}
        placeholder={placeholder}
        variant={varient}
        onChange={handleInputChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        style={{ ...(containerStyles || {}) }}
        required={required}
        disabled={disabled}
        className="input_text__textfield"
        FormHelperTextProps={{
          className: `input_text__helper ${
            hasError ? 'input_text__helper--error' : ''
          }`,
        }}
        helperText={
          effectiveHelperText && (
            <span
              className="input_text__helper-text"
              style={helperTextProps?.style}
            >
              {showIcon && (
                <span className="input_text__helper-icon">
                  <img
                    src={
                      hasError
                        ? SHARED_SVGS.InputInfoError
                        : SHARED_SVGS.InputInfo
                    }
                    alt={hasError ? 'Error Icon' : 'Info Icon'}
                  />
                </span>
              )}
              {effectiveHelperText}
            </span>
          )
        }
        InputLabelProps={{
          shrink: true,
          className: 'input_text__label',
        }}
        InputProps={inputProps}
        inputProps={{
          type: inputType,
          onKeyDown: handleKeyDown,
          dir: textDirection,
          maxLength: effectiveMaxLength,
          ...inputFieldProps,
          style: mergedStyles,
        }}
      >
        {children}
      </TextField>
    </div>
  );
};
