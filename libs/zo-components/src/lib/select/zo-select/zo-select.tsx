import React, { useContext, useState, useEffect, useRef, useMemo } from 'react';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import Icon from 'react-native-easy-icon';
import { MenuProps as MuiMenuProps } from '@mui/material/Menu';

import {
  InputAdornment,
  ListItemText,
  ListSubheader,
  SxProps,
} from '@mui/material';
import './zo-select.scss';
import { Avatar, SHARED_SVGS } from '@zonofi/shared';
import { convertCamelCaseToRegularCase } from '@zonofi/common';
import _ from 'lodash';
import { Theme } from '@mui/system';

export interface option {
  label: string;
  icon?: any;
  subValue?: string;
  value: string;
}

interface SingleSelectProps {
  /**
   * Provide options which is shown in the drop down list.
   */
  options: option[];
  /**
   * Provide the title of the drop down list.
   */
  title?: string;

  /**
   * Value for drop down
   */
  value: any;
  error?: boolean;
  helperText?: string;
  showIcon?: boolean;
  /**
   * Callback function to be called on select of item from drop down list.
   */
  onSelectValue: (val: any) => void;
  /**
   * Placeholder text for the drop down
   */
  placeholder: string;
  /**
   * Enable search within options when true.
   */
  isSearch?: boolean;
  /**
   * Custom style populated over the multi-select.
   */
  customMultiSelectStyle?: React.CSSProperties;

  /**
   * Custom style populated on the input field
   */
  customInputStyle?: React.CSSProperties;
  /**
   * Provide this value for the required drop down (default: false)
   */
  customZoContainerStyle?: React.CSSProperties;
  /** Top Container CSS */
  required?: boolean;
  /** Avatar to be populated on the left of the option text. */
  setAvatar?: React.JSX.Element;
  /** Hide the avatar when false. */
  showAvatar?: boolean;
  /** Single select mode when true (default is multi-select). */
  singleSelect?: boolean;
  /** Element to display at the end of the input field. */
  endAdornment?: React.JSX.Element;
  /** Disabled state */
  disabled?: boolean;
  /** Callback on click */
  onclick?: () => void;
  /** Limit tags count (default: 4) */
  limitTag?: number;
  customMenuItemStyles?: SxProps<Theme> | undefined;
  onFocus?: (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement, Element>
  ) => any;
  onBlur?: (val: string) => void;
  focusInput?: boolean;
  startAdornment?: React.JSX.Element;
  selectInputStyle?: React.CSSProperties;
  optionInputStyle?: React.CSSProperties;
  menuInputStyle?: React.CSSProperties;
  callBackSearch?: (value: string) => void;
  customMenuStyles?: React.CSSProperties;
  onlySelect?: boolean;
  fontSize?: number;
  renderValue?: (selected: string) => React.JSX.Element;
  titleClassName?: string;
  onSearchKeyEnter?: (text: string) => void;
  placeHolderStyles?: React.CSSProperties;
  searchText?: string;
  /**
   * Z-index for the dropdown menu. Use when ZoSelect is inside a Drawer/Modal
   * with high z-index (e.g. drawerZIndex + 1).
   */
  menuZIndex?: number;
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

const ArrowIcon = ({ isOpen }: { isOpen: boolean }) => (
  <div
    onClick={(e) => e.stopPropagation()}
    style={{
      display: 'flex',
      alignItems: 'center',
      position: 'absolute',
      right: 0,
    }}
  >
    <img
      src={isOpen ? SHARED_SVGS.SelectArrowUp : SHARED_SVGS.SelectArrowDown}
      alt="Arrow Icon"
      style={{
        width: '16px',
        height: '16px',
        marginRight: '10px',
        transition: 'transform 0.3s ease',
        cursor: 'pointer',
        filter: isOpen
          ? 'invert(29%) sepia(10%) saturate(178%) hue-rotate(199deg) brightness(87%) contrast(88%)'
          : 'invert(29%) sepia(10%) saturate(178%) hue-rotate(199deg) brightness(87%) contrast(88%)',
      }}
    />
  </div>
);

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
    customMenuStyles,
    selectInputStyle,
    setAvatar,
    showAvatar = false,
    singleSelect = false,
    endAdornment = null,
    disabled = false,
    limitTag = 4,
    onclick,
    onFocus,
    onBlur,
    focusInput,
    startAdornment = null,
    customZoContainerStyle,
    customMenuItemStyles,
    renderValue,
    titleClassName,
    fontSize,
    isSearch = false,
    helperText = '',
    showIcon = false,
    error = false,
    onSearchKeyEnter,
    placeHolderStyles = {} as React.CSSProperties,
    callBackSearch,
    searchText,
    menuZIndex,
  } = props;

  const [borderColor, setBorderColor] = useState('#626F86');
  const [val, setVal] = useState('');
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (value) {
      setVal(value);
    }
  }, [value]);

  useEffect(() => {
    if (open && isSearch) {
      // focus search input when menu opens
      setTimeout(() => searchRef.current?.focus(), 0);
    }
  }, [open, isSearch]);

  const handleChange = (e: any) => {
    const selectedValue = e.target.value;
    if (required && !selectedValue) {
      // setError(true);
    } else {
      // setError(false);
      onSelectValue(selectedValue);
    }
    setVal(selectedValue);
  };
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (focusInput && ref && !_.isNull(ref)) {
      ref?.current?.focus();
    } else if (ref && ref?.current?.blur) {
      ref?.current?.blur();
    }
  }, [focusInput]);

  // Filter options when search is enabled
  const displayedOptions = useMemo(() => {
    if (isSearch && searchTerm) {
      return options.filter((opt) =>
        [opt.label, opt.value, opt.subValue || '']
          .join(' ')
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
      );
    }
    return options;
  }, [isSearch, searchTerm, options]);

  useEffect(() => {
    if (searchTerm && onSearchKeyEnter) {
      onSearchKeyEnter(searchTerm);
    }
  }, [searchTerm]);

  const menuProps: Partial<MuiMenuProps> = {
    PaperProps: { sx: { ...customMenuStyles } },
    MenuListProps: {
      disablePadding: true,
      onMouseDown: (e) => e.stopPropagation(),
      onBlur: (e) => e.stopPropagation(),
    },
    disableAutoFocusItem: true,
    autoFocus: false,
    ...(menuZIndex !== undefined && {
      slotProps: {
        root: {
          style: { zIndex: menuZIndex },
        },
      },
    }),
  };

  return (
    <div
      className="zo-select-container font-regular"
      style={{ width: '100%', ...customZoContainerStyle }}
    >
      {title && (
        <span
          className={
            titleClassName
              ? `${titleClassName}`
              : `select_title ${val ? 'active' : ''}`
          }
          style={{
            color: open
              ? '#32a7e8'
              : error
                ? 'red'
                : !titleClassName
                  ? '#000000'
                  : undefined,
          }}
        >
          {title}
          {required && <span className="select_asterisk">*</span>}
        </span>
      )}
      <Select
        labelId="select-label"
        name={'State'}
        error={error}
        id={'hello'}
        required={required}
        value={val?.includes('_') ? convertCamelCaseToRegularCase(val) : val}
        inputRef={ref}
        disabled={disabled}
        onChange={handleChange}
        placeholder={placeholder}
        onFocus={(e) => {
          onFocus && onFocus(e);
        }}
        startAdornment={
          startAdornment ? (
            <InputAdornment position="start">{startAdornment}</InputAdornment>
          ) : null
        }
        onBlur={(e) => {
          onBlur && onBlur(e?.target?.value);
        }}
        renderValue={
          renderValue
            ? renderValue
            : (selected) => {
                if (!selected) {
                  return (
                    <span
                      style={{
                        color: '#bfbfbf',
                        ...(fontSize ? { fontSize } : { fontSize: '16px' }),
                        ...placeHolderStyles,
                      }}
                    >
                      {placeholder}
                    </span>
                  );
                }
                return (
                  <span
                    style={{
                      color: '#000',
                      ...(fontSize ? { fontSize } : { fontSize: '16px' }),
                    }}
                  >
                    {selected}
                  </span>
                );
              }
        }
        displayEmpty
        onOpen={handleOpen}
        onClose={handleClose}
        IconComponent={() =>
          endAdornment ? endAdornment : <ArrowIcon isOpen={open} />
        }
        className="custom-select font-regular"
        MenuProps={menuProps as any}
        sx={{
          '& .MuiSelect-select': {
            color: val ? '#8C8C8C' : '#bfbfbf',
            fontSize: '16px',
            padding: '10px',
            fontFamily: 'Segoe-UI-VF',
            paddingRight: '0px',
            zIndex: 99,
            ...selectInputStyle,
          },
          borderRadius: '6px',
          ...customInputStyle,
        }}
      >
        {isSearch && (
          <ListSubheader
            disableSticky={false}
            sx={{
              position: 'sticky',
              top: 0,
              zIndex: 1,
              backgroundColor: '#fff',
              padding: '8px 16px',
            }}
            onMouseDown={(e) => e.stopPropagation()}
            onClick={(e) => e.stopPropagation()}
            onBlur={(e) => e.stopPropagation()}
          >
            <TextField
              inputRef={searchRef}
              autoFocus
              placeholder="Search..."
              value={searchText ? searchText : searchTerm}
              onChange={(e) => {
                callBackSearch
                  ? callBackSearch(e?.target.value)
                  : setSearchTerm(e.target.value);
              }}
              onKeyDown={(e) => e.stopPropagation()}
              onBlur={(e) => e.stopPropagation()}
              size="small"
              fullWidth
              variant="outlined"
              InputProps={{
                style: {
                  fontSize: '14px',
                  height: '32px',
                  fontFamily: 'Segoe-UI-VF',
                },
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  '& fieldset': {
                    borderColor: '#D9D9D9',
                    borderWidth: '1px',
                  },
                  '&:hover fieldset': {
                    borderColor: '#D9D9D9',
                    borderWidth: '1px',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#D9D9D9',
                    borderWidth: '1px',
                  },
                },
              }}
            />
          </ListSubheader>
        )}
        {displayedOptions?.map((option) => (
          <MenuItem
            key={option.value}
            value={option.value}
            sx={{
              '& .option-container': {
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '12px',
                boxSizing: 'border-box',
                ...(fontSize ? { fontSize } : {}),
                fontFamily: 'Segoe-UI-VF',
              },
              ...customMenuItemStyles,
              '&.Mui-selected': { backgroundColor: '#ebf6fd' },
              '&:hover': { backgroundColor: '#ebf6fd' },
            }}
          >
            <div className="option-container">
              <span
                style={
                  option?.icon
                    ? {
                        display: 'flex',
                        justifyContent: 'center',
                        width: '28px',
                        alignItems: 'flex-start',
                      }
                    : {}
                }
              >
                {showAvatar &&
                  (setAvatar || (
                    <Avatar cfa={true} title={option.label} size={24} />
                  ))}
                {option?.icon && (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      height: '100%',
                      width: '52px',
                      justifyContent: 'flex-start',
                    }}
                  >
                    {typeof option?.icon === 'string' ? (
                      <img src={option.icon} alt="" width={20} height={20} />
                    ) : (
                      <option.icon width={20} height={20} />
                    )}
                  </div>
                )}
              </span>
              {option?.subValue ? (
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    flex: 1,
                    gap: '2px',
                    alignItems: 'flex-start',
                  }}
                >
                  <span
                    className="font-regular"
                    style={{
                      ...(fontSize ? { fontSize } : { fontSize: '14px' }),
                      lineHeight: '20px',
                    }}
                  >
                    {option?.value}
                  </span>
                  <span
                    className="font-regular"
                    style={{
                      fontSize: '12px',
                      lineHeight: '16px',
                      color: '#595959',
                      whiteSpace: 'normal',
                    }}
                  >
                    {option?.subValue}
                  </span>
                </div>
              ) : (
                <ListItemText
                  disableTypography
                  primary={
                    option.label?.includes('_')
                      ? convertCamelCaseToRegularCase(option.label)
                      : option.label
                  }
                  className="list-item-text primary-font-regular"
                />
              )}
            </div>
          </MenuItem>
        ))}
      </Select>
      {helperText && error && (
        <div
          className={`zo-select__helper-text ${
            error ? 'zo-select__helper--error' : ''
          }`}
        >
          {showIcon && (
            <span className="zo-select__helper-icon">
              <img
                src={error ? SHARED_SVGS.InputInfoError : SHARED_SVGS.InputInfo}
                alt={error ? 'Error Icon' : 'Info Icon'}
                width={18}
                height={18}
              />
            </span>
          )}
          {helperText}
        </div>
      )}
    </div>
  );
}
