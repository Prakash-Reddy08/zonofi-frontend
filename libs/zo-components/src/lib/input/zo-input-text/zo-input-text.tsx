import {
    FormHelperTextProps,
    InputLabelProps,
    TextField,
    TextFieldVariants,
} from '@mui/material';
import React, {
    CSSProperties,
    InputHTMLAttributes,
    useContext,
    useEffect,
    useRef,
    useState,
} from 'react';
import { ThemeContext } from '@zonofi/shared';
import './zo-input-text.scss';
import InfoIcon from '@mui/icons-material/Info';
import { borderRadius, color } from '@mui/system';
import { SHARED_SVGS } from '@zonofi/shared';
import zIndex from '@mui/material/styles/zIndex';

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
    editable?: any;
    showIcon?: boolean;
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
     * Indicates whether the input should be rendered as a select dropdown.
     * If true, the component will render as a select element instead of an input.
     */
    isSelect?: boolean;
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
    editable = false,
    showIcon = false,
    disabled = false,
    helperText = '',
    helperTextProps,
    children,
    isSelect = false,
    textDirection,
    error = false,
    textFeildStyleProps,
    inputFieldProps,
    key,
    ref,
    onKeyDown,
    focusInput = false,
    onFocus,
    borderColor,
    inputLabelProps,
    title,
}) => {
    if (!ref) {
        ref = useRef<HTMLInputElement>(null);
    }

    const [val, setVal] = useState('');
    const { theme } = useContext(ThemeContext);
    const [isFocused, setIsFocused] = useState(false);

    useEffect(() => {
        if (focusInput) {
            ref?.current?.focus();
        } else {
            ref?.current?.blur();
        }
    }, [focusInput]);

    useEffect(() => {
        setVal(value);
    }, [value]);

    const mergedStyles = {
        height: 'auto',
        padding: '10px 0px',
        fontSize: '16px',
        fontFamily: 'Segoe-UI',
        outline: 'none',
        zIndex: 9,
        borderRadius: 6,
        ...(inputFieldProps?.style || {}),
    };


    return (
        <div className='input_text font-regular'>
            {title && (
                <span className={`input_text__title ${error ? 'input_text__error' : isFocused ? 'input_text__focused' : ''}`}>
                    {title}
                    {required && <span className="input_text__asterisk">*</span>}
                </span>
            )}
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
                onChange={(e) => setVal(e.target.value)}
                onFocus={(e) => {
                    setIsFocused(true);
                    onFocus && onFocus(e);
                }}
                onBlur={(e) => {
                    setIsFocused(false);
                    onBlur(e?.target?.value);
                }}
                required={required}
                contentEditable={editable}
                disabled={disabled}
                className="input_text__textfield"

                FormHelperTextProps={{
                    className: `input_text__helper ${error ? 'input_text__helper--error' : ''}`,
                }}
                helperText={
                    helperText && (
                        <span className="input_text__helper-text">
                            {showIcon && ( // Replace `showIcon` with the actual condition
                                <span className="input_text__helper-icon">
                                    <img
                                        src={error ? SHARED_SVGS.InputInfoError : SHARED_SVGS.InputInfo}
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
                    className: "input_text__label",
                }}
                InputProps={{
                    style: { paddingLeft: 12, paddingRight: 12, fontSize: 16, fontFamily: 'Segoe-UI', ...textFeildStyleProps },
                    // startAdornment: startAdornment && startAdornment,
                    startAdornment: startAdornment && (
                        <span className="custom-adornment-class"> {/* Apply custom class here */}
                            {startAdornment}
                        </span>
                    ),
                    endAdornment: endAdornment && endAdornment,
                }}
                inputProps={{
                    onKeyDown: (e) => onKeyDown && onKeyDown(e, ref?.current?.value),
                    dir: textDirection,
                    ...inputFieldProps,
                    style: mergedStyles,
                }}
                select={isSelect}
            >
                {children}
            </TextField>
        </div>
    );
};

