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
import { getCurrencySign, splitPhoneNumber } from '@zonofi/common';
import { CountryCodeSelector } from './country-code-selector';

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
      if (dialCode !== currentCountryCode) {
        setCurrentCountryCode(dialCode);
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

      if (inputType === 'number') {
        if (inputValue === '') {
          setVal('');
          return;
        }

        if (!/^\d+$/.test(inputValue)) return;

        if (!_.isUndefined(maxLength) && inputValue.length > maxLength) return;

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
    [inputType, max, maxLength, min]
  );

  const handleBlur = useCallback(
    (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(false);
      if (inputVariant === 'phone') {
        const codeWithoutPlus = currentCountryCode?.replace(/^\+/, '');
        onBlur(`${codeWithoutPlus}${String(val)}`);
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
      onFocus?.(e);
    },
    [onFocus]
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
      // Always pass full phone number with country code
      onBlur(`${code}${String(val)}`);
      // isInternalChange.current = true;
    },
    [val, onBlur]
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
      endAdornment: endAdornment || undefined,
    }),
    [inputVariant, value, disabled, val, endAdornment, inputStyles]
  );

  // Helper: Get prefix based on variant

  // Memoize title classes
  const titleClassName = useMemo(() => {
    const classes = ['input_text__title'];
    if (error) classes.push('input_text__error');
    else if (isFocused) classes.push('input_text__focused');
    return classes.join(' ');
  }, [error, isFocused]);

  // Memoize helper text classes
  const helperClassName = useMemo(() => {
    const classes = ['input_text__helper'];
    if (error) classes.push('input_text__helper--error');
    return classes.join(' ');
  }, [error]);

  return (
    <div
      className="input_text font-regular"
      style={{ ...customZoInputContainerStyle }}
    >
      <span className="zo-input-text-container">
        {title && (
          <span
            className={`input_text__title ${
              error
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
        error={error}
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
            error ? 'input_text__helper--error' : ''
          }`,
        }}
        helperText={
          helperText && (
            <span
              className="input_text__helper-text"
              style={helperTextProps?.style}
            >
              {showIcon && (
                <span className="input_text__helper-icon">
                  <img
                    src={
                      error ? SHARED_SVGS.InputInfoError : SHARED_SVGS.InputInfo
                    }
                    alt={error ? 'Error Icon' : 'Info Icon'}
                  />
                </span>
              )}
              {helperText}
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
          ...inputFieldProps,
          style: mergedStyles,
        }}
      >
        {children}
      </TextField>
    </div>
  );
};
