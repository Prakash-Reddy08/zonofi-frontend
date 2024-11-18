import React, { useContext, useState, useEffect } from 'react';
import Checkbox from '@mui/material/Checkbox';
import TextField from '@mui/material/TextField';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete';
import Icon from 'react-native-easy-icon';
import { Chip, ListItemText, OutlinedInput } from '@mui/material';
import './zo-select.scss';
import { Avatar, SHARED_SVGS, ThemeContext } from '@zonofi/shared';

interface option {
    label: string;
    value: string;
}
interface SingleSelectProps {
    /**
     * Provide options which is shwon in the drop donw list.
     */
    options: option[];
    /**
     * Provide the tite of the drop down list.
     */
    title?: string;

    /**
     * Value for dorp down
     */
    value: any;
    /**
     * Callback function to be called on selcet of item from drop down list.
     */
    onSelectValue: (val: any) => void;
    /**
     * Placeholder text for the drop down
     */
    placeholder: string;
    /**
     * Custom style populated over the multi-select.
     */
    customMultiSelectStyle?: React.CSSProperties;
    /**
     * Custom style populated on the input feild
     */
    customInputStyle?: React.CSSProperties;
    /**
     * Provide this value for the required drop down (default: false)
     */
    required?: boolean;
    /**
     * Avatar to be populated on the left of the option text. (By default Text Avatar to be shown)
     */
    setAvatar?: React.JSX.Element;
    /**
     * Property to hide the avatar. by defalue false value is given.
     */
    showAvatar?: boolean;
    /**
     * Property to be allowed for single select. By default false value is given (By default Multiselect is applied)
     */
    singleSelect?: boolean;
    /**
     * An element to display at the end of the input field.
     * Example: An icon or text.
     */
    endAdornment?: React.JSX.Element;
    /**
     * Disabled multi-select or select. By defaut false is given
     */
    disabled?: boolean;
    /**
     * Callback function to be called on click of multiselect
     */
    onclick?: () => void;
    /**
     * Provide the Limit tags. by defaut 4 is given
     */
    limitTag?: number;
}

const uncheckedIcon = (
    <img
        alt="uncheckedBox"
        src={SHARED_SVGS.UncheckedBox}
        width="16px"
        height="16px"
        style={{ marginTop: '2px' }}
    />
);
const checkedIcon = (
    <Icon type={'antdesign'} name={'checksquare'} size={16} color="#2C9AD9" />
);
const closeIcon = (
    <Icon
        type={'evilicon'}
        name={'close'}
        size={16}
        color="#626F86"
        //@ts-ignore
        style={{ cursor: 'pointer' }}
    />
);
// const CustomArrowIcon = () => (
//     <Icon type="material" name="keyboard-arrow-down" size={22} color="#999" />
// );

export function ZoSelect(props: SingleSelectProps) {
    const {
        title,
        options,
        placeholder,
        required,
        value,
        onSelectValue,
        customInputStyle,
        customMultiSelectStyle,
        setAvatar,
        showAvatar = false,
        singleSelect = false,
        endAdornment = null,
        disabled = false,
        limitTag = 4,
        onclick,
    } = props;
    // const optionss = options || []; // Ensure options is not undefined
    // const values = value || [];
    const { theme } = useContext(ThemeContext);
    const [borderColor, setBorderColor] = useState('#626F86');
    const [val, setVal] = useState('');
    console.log(value, options, "return the values res")

    const titleColor = val ? '#2C9AD9' : '#000';

    useEffect(() => {
        if (value) {
            setVal(value);
        }
    }, [value]);

    const [error, setError] = useState(false);

    const handleChange = (e: any) => {
        const selectedValue = e.target.value;
        if (required && !selectedValue) {
            setError(true);
        } else {
            setError(false);
            onSelectValue(selectedValue);
        }
        setVal(selectedValue);
    };

    return (
        <div className="zo-select-container">
            {title && (
                <span
                    className={`select_title ${val ? 'active' : ''}`}
                >
                    {title}
                    {required && <span className="select_asterisk">*</span>}
                </span>
            )}
            <Select
                labelId="select-label"
                name={'State'}
                id={'hello'}
                required={required}
                value={val}
                disabled={disabled}
                onChange={handleChange}
                renderValue={(selected) => {
                    return selected || placeholder;
                }}
                // IconComponent={CustomArrowIcon} // Replace the default arrow icon
                className="custom-select"
            // onChange={(e) => {
            //     setVal(e.target.value);
            //     onSelectValue(e.target.value);  // Pass the selected value to parent callback
            // }}
            // input={
            //     <OutlinedInput
            //         label={'Hello'}
            //         sx={{ fontSize: 14 }}
            //         placeholder={'Select Any One'}
            //     />
            // }
            // MenuProps={{
            //     PaperProps: {
            //         style: {
            //             fontSize: '14px',
            //         },
            //     },
            // }}
            // sx={{
            //     borderRadius: '6px',
            //     height: '42px',
            //     // border: `1px solid ${val ? '#2C9AD9' : '#626F86'}`, // Default border color
            //     "& .MuiSelect-select": {
            //         // color: val ? '#2C9AD9' : '#000', // Text color based on selection
            //     },
            //     "&.Mui-focused .MuiSelect-select": {
            //         // color: '#2C9AD9', // Text color when focused
            //         borderColor: '#2C9AD9', // Border color when focused
            //         borderWidth: '1px',
            //     },
            //     "&.Mui-focused": {
            //         borderColor: '#2C9AD9', // Border color when focused
            //         borderWidth: '1px',
            //     },
            //     "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            //         borderColor: '#2C9AD9', // Set border color to blue
            //         borderWidth: '1px',     // Set border width to 1px
            //     },
            // }}
            >
                {/* {[{ value: "1", label: "One" }, { value: "2", label: "Two" }, { value: "3", label: "Three" }]?.map((option) => {
                    return (
                        <MenuItem key={option?.value} value={option?.value}>
                            <ListItemText
                                disableTypography
                                primary={option?.label}
                                sx={{ fontSize: 14, margin: 0 }}
                            />
                        </MenuItem>
                    )
                })} */}
                {/* {optionss.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                        <ListItemText
                            disableTypography
                            primary={option.label}
                            sx={{ fontSize: 14, margin: 0 }}
                        />
                    </MenuItem>
                ))} */}
                {options.map((option) => {
                    return (
                        <MenuItem key={option.value} value={option.value}>
                            <div className="option-container">
                                <span>
                                    {showAvatar &&
                                        (setAvatar || <Avatar cfa={true} title={option.label} size={24} />)}
                                </span>
                                <ListItemText
                                    disableTypography
                                    primary={option.label}
                                    className="list-item-text"
                                />
                            </div>
                        </MenuItem>
                    )
                })}
            </Select>

        </div>
    )

}
