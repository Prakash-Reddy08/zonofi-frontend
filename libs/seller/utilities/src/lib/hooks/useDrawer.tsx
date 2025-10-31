import React, { useContext, useEffect, useRef, useState } from 'react';
import {
  colors,
  ThemeContext,
  DrawerTab,
  LoadingSpinner,
  SHARED_SVGS,
  fontConfig,
  getTagItem,
} from '@zonofi/shared';
import {
  Checkbox,
  FormControl,
  FormHelperText,
  IconButton,
  InputAdornment,
  InputLabel,
  ListItemText,
  MenuItem,
  OutlinedInput,
  Select,
  SelectChangeEvent,
  TextField,
} from '@mui/material';
import { isNaN, isString } from 'lodash';
import Icon from 'react-native-easy-icon';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';
import {
  DrawerConfigValues,
  DrawerKey,
  DrawerBlock,
  DrawerSection,
  DrawerInput,
} from '@zonofi/seller-rtk-store';
import { View } from 'react-native';
import {
  emailValidate,
  getCurrencySign,
  splitPhoneNumber,
} from '@zonofi/common';
import { CountryCodeSelector } from '@zonofi/zo-components';
import { digitCounts, i18nService } from '@zonofi/i18n';

enum ErrorTypes {
  REQUIRED = 'required',
  INVALID_VALUE = 'invalid_value',
}

interface useDrawerProps {
  drawerConfig: Record<any, DrawerConfigValues>;
  onChange: (
    e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>,
    name: string,
  ) => any;
  formDetails: any;
  tabIcons?: {
    icon: string;
    focused: string;
  }[];
  onChangeDropdown?: (e: SelectChangeEvent<string> | any, name: string) => any;
  onChangeCheckboxDropdown?: (
    e: SelectChangeEvent<string>,
    name: string,
  ) => any;
  onChangeDate?: (e: any, name: string) => any;
  dropdownOptions?: Record<
    any,
    {
      value: string | any;
      label: string;
    }[]
  >;
  selectedOptions?: Record<
    any,
    {
      value: number | any;
      label: string;
    }[]
  >;
  onChangeSelectedOptions?: Record<
    any,
    React.Dispatch<
      React.SetStateAction<
        {
          value: number | any;
          label: string;
        }[]
      >
    >
  >;
  customDropdown?: Record<any, JSX.Element>;
  customOptionsComponent?: Record<any, (option: any) => JSX.Element>;
  customSectionComponent?: Record<any, JSX.Element>;
  customSectionHeaderComponent?: Record<any, JSX.Element>;
  customBlockComponent?: Record<any, JSX.Element>;
  refreshIcon?: Record<any, { enable: boolean; onClick: any }>;
  onOpenDropdown?: Record<any, any>;
  dropdownLoading?: Record<any, boolean>;
  disabledInputs?: Record<any, boolean>;
  onPhoneBlur?: Record<any, (val: string) => void>;
}

export const useDrawer = ({
  drawerConfig,
  onChange,
  onChangeDropdown,
  onChangeCheckboxDropdown,
  onChangeDate,
  formDetails,
  tabIcons,
  dropdownOptions,
  customOptionsComponent,
  customSectionComponent,
  customSectionHeaderComponent,
  customBlockComponent,
  refreshIcon,
  onOpenDropdown,
  dropdownLoading,
  disabledInputs,
  selectedOptions,
  customDropdown,
  onChangeSelectedOptions,
  onPhoneBlur,
}: useDrawerProps) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [errorInput, setErrorInput] = useState('');
  const [errorType, setErrorType] = useState<ErrorTypes>();
  const [sideDropdown, setSideDropdown] = useState({ show: false, id: '' });
  const [sideDropdownShow, setSideDropdownShow] = useState({
    show: false,
    id: '',
  });
  const [dropDownFocus, setDropDownFocus] = useState(false);
  const phoneCountryCodesRef = useRef<Record<string, string>>({});
  const isInternalChangeRef = useRef<Record<string, boolean>>({});

  useEffect(() => {
    const newCodes: Record<string, string> = {};

    Object.keys(drawerConfig).forEach((key) => {
      const tabKey = key as DrawerKey;
      const tabDetails = drawerConfig[tabKey];

      tabDetails?.sections?.forEach((section) => {
        section?.blocks?.forEach((block) => {
          block?.inputs?.forEach((input) => {
            if (
              input?.prefixType === 'mobile' &&
              !isInternalChangeRef.current[input?.name]
            ) {
              const phoneData = splitPhoneNumber(
                formDetails[input?.name] || '',
              );
              newCodes[input.name] =
                phoneData.dialCode ?? i18nService.getCurrentDialCode();
            }
          });
        });
      });
    });

    phoneCountryCodesRef.current = newCodes;
  }, [drawerConfig, formDetails]);

  const onDelete = (val: string, drawerName: string) => {
    const filteredList = selectedOptions
      ? selectedOptions[drawerName]?.filter((item) => item?.value !== val)
      : [];

    onChangeSelectedOptions &&
      onChangeSelectedOptions[drawerName](filteredList);
  };

  const getTextWidth = (text) => {
    // Create a temporary off-screen div
    const div = document.createElement('div');
    div.style.position = 'absolute';
    div.style.visibility = 'hidden';
    div.style.whiteSpace = 'nowrap';
    div.textContent = text;
    document.body.appendChild(div);

    // Get the width
    const width = div.offsetWidth;

    // Remove the temporary div
    document.body.removeChild(div);

    return width;
  };

  const tabs = Object.keys(drawerConfig)?.map((key, index) => {
    const tabKey = key as DrawerKey;
    const tabDetails = drawerConfig[tabKey];
    const tabHeading = tabDetails?.tabName;
    const tabSections = tabDetails?.sections;

    const renderSubTypeDropdown = (subInputType: string, value: string) => {
      const textWidth = getTextWidth(value);
      return (
        <div
          style={{
            boxShadow:
              '0px 1px 2px rgba(0, 0, 0, 0.1), 0px -1px 2px rgba(0, 0, 0, 0.1)',
            borderWidth: 1,
            borderStyle: 'solid',
            borderColor: '#d5d5d4',
            borderRadius: 4,
            display: 'flex',
            flexDirection: 'column',
            position: 'absolute',
            zIndex: 97263726,
            left: textWidth + 12,
            marginTop: -25,
            backgroundColor: colors.white.color,
          }}
        >
          {dropdownOptions &&
            dropdownOptions[subInputType].map((item, index) => {
              return (
                <div
                  style={{
                    paddingLeft: 15,
                    paddingRight: 15,
                    justifyContent: 'space-between',
                    display: 'flex',
                    height: 34,
                    alignItems: 'center',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={(e) => {
                    (e.target as HTMLDivElement).style.backgroundColor =
                      '#f0f0f0';
                  }}
                  onMouseLeave={(e) => {
                    (e.target as HTMLDivElement).style.backgroundColor =
                      'transparent';
                  }}
                  onClick={() => {
                    onChangeDropdown &&
                      onChangeDropdown(item?.value, subInputType);
                    setSideDropdown({ show: false, id: '' });
                    setSideDropdownShow({ show: false, id: '' });
                  }}
                >
                  <p
                    style={{
                      fontSize: 14,
                      ...fontConfig.default.segoeRegular,
                      color: theme.text.primary,
                    }}
                  >
                    {item?.label}
                  </p>
                </div>
              );
            })}
        </div>
      );
    };

    const renderInput = (drawerInput: DrawerInput, index: number) => {
      let prefix: string | JSX.Element = '';

      const handleCountryCodeChange = (code: string) => {
        phoneCountryCodesRef.current[drawerInput?.name] = code;
        const phoneData = splitPhoneNumber(
          formDetails[drawerInput?.name] || '',
        );
        const phoneNumberOnly = phoneData.phone || '';
        const codeWithoutPlus = code.replace(/^\+/, '');
        const fullPhone = `${codeWithoutPlus}${phoneNumberOnly}`;
        if (onPhoneBlur && onPhoneBlur[drawerInput?.name]) {
          onPhoneBlur[drawerInput?.name](fullPhone);
        }
      };

      if (drawerInput?.prefixType === 'mobile') {
        // Get current country code from ref or parse from formDetails
        let currentCountryCode =
          phoneCountryCodesRef.current[drawerInput?.name];
        if (!isInternalChangeRef.current[drawerInput?.name]) {
          const phoneData = splitPhoneNumber(
            formDetails[drawerInput?.name] || '',
          );
          currentCountryCode = phoneData.dialCode || '';
          if (currentCountryCode) {
            phoneCountryCodesRef.current[drawerInput?.name] =
              currentCountryCode;
          }
        }

        prefix = (
          <CountryCodeSelector
            initial={currentCountryCode}
            onChange={handleCountryCodeChange}
          />
        );
      }

      if (drawerInput?.prefixType === 'currency') {
        prefix = getCurrencySign();
      }

      const startAdornment = prefix ? (
        <InputAdornment position="start">
          {isString(prefix) ? (
            <span style={{ fontSize: '13px' }}>{prefix}</span>
          ) : (
            prefix
          )}
        </InputAdornment>
      ) : null;

      switch (drawerInput?.inputType) {
        case 'textInput':
          return (
            <TextField
              variant="outlined"
              inputProps={{
                style: { fontSize: 13 },
                maxLength: 100,
              }}
              InputLabelProps={{ style: { fontSize: 13 } }}
              InputProps={{
                sx: { borderRadius: '10px' },
                startAdornment: startAdornment,
              }}
              label={drawerInput?.label}
              name={drawerInput?.name}
              id={drawerInput?.name}
              key={index}
              placeholder={drawerInput?.placeholder || ''}
              required={drawerInput?.required}
              onChange={(e) => {
                if (drawerInput?.prefixType === 'mobile') {
                  isInternalChangeRef.current[drawerInput?.name] = true;
                  const inputValue = e.target.value;
                  const currentCountryCode =
                    i18nService.getCurrentCountryCode();

                  if (inputValue.length <= digitCounts[currentCountryCode])
                    onChange(
                      { ...e, target: { ...e.target, value: inputValue } },
                      drawerInput?.name,
                    );
                } else {
                  onChange(e, drawerInput?.name);
                }
              }}
              value={
                drawerInput?.prefixType === 'mobile' &&
                !isInternalChangeRef.current[drawerInput?.name]
                  ? splitPhoneNumber(formDetails[drawerInput?.name]).phone
                  : formDetails[drawerInput?.name]
              }
              disabled={
                (disabledInputs && disabledInputs[drawerInput?.name]) ||
                (drawerInput?.label === 'Customer Code' && formDetails?.id)
              }
              style={{
                flex: 1,
                marginLeft: 5,
                marginRight: 5,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
              error={errorInput === drawerInput?.name || false}
              helperText={
                errorInput === drawerInput?.name
                  ? errorType === ErrorTypes.REQUIRED
                    ? 'Required field'
                    : 'Invalid'
                  : null
              }
              onBlur={(e) => {
                // For mobile inputs, ensure full phone is sent on blur
                if (drawerInput?.prefixType === 'mobile') {
                  const currentCountryCode =
                    i18nService.getCurrentCountryCode();
                  const codeWithoutPlus =
                    currentCountryCode?.replace(/^\+/, '') || '';
                  const phoneData = splitPhoneNumber(
                    formDetails[drawerInput?.name] || '',
                  );
                  const phoneOnly = !isInternalChangeRef.current[
                    drawerInput?.name
                  ]
                    ? phoneData.phone
                    : e.target.value;
                  const fullPhone = `${codeWithoutPlus}${phoneOnly}`;

                  if (onPhoneBlur && onPhoneBlur[drawerInput?.name]) {
                    onPhoneBlur[drawerInput?.name](fullPhone);
                  }
                  isInternalChangeRef.current[drawerInput?.name] = false;
                }
              }}
            />
          );
        case 'dropdownInput':
          return (
            <FormControl
              style={{
                flex: 1,
                marginLeft: 5,
                marginRight: 5,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
              required={drawerInput?.required}
              error={errorInput === drawerInput?.name || false}
            >
              <InputLabel id="select-label" style={{ fontSize: 13 }}>
                {drawerInput?.label}
              </InputLabel>
              <Select
                labelId="select-label"
                name={drawerInput?.name}
                id={drawerInput?.name}
                key={index}
                required={drawerInput?.required}
                value={formDetails[drawerInput?.name]?.value}
                onOpen={() =>
                  onOpenDropdown &&
                  onOpenDropdown[drawerInput?.name] &&
                  onOpenDropdown[drawerInput?.name]()
                }
                onChange={(e) =>
                  onChangeDropdown && onChangeDropdown(e, drawerInput?.name)
                }
                input={
                  <OutlinedInput
                    label={drawerInput?.label}
                    sx={{ fontSize: 13 }}
                    placeholder={drawerInput?.placeholder || ''}
                  />
                }
                MenuProps={{
                  PaperProps: {
                    style: {
                      fontSize: 13,
                    },
                  },
                }}
                endAdornment={
                  refreshIcon && refreshIcon[drawerInput?.name]?.enable ? (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() =>
                          refreshIcon &&
                          refreshIcon[drawerInput?.name]?.onClick()
                        }
                        edge="end"
                        style={{ marginRight: 12 }}
                      >
                        <Icon
                          name="reload"
                          type="simple-line-icon"
                          size={18}
                          color={colors.gray.primary}
                        />
                      </IconButton>
                    </InputAdornment>
                  ) : (
                    <></>
                  )
                }
                style={{
                  borderRadius: '10px',
                }}
              >
                {dropdownLoading && dropdownLoading[drawerInput?.name] && (
                  <div style={{ flex: 1 }}>
                    <LoadingSpinner size={'small'} />
                  </div>
                )}
                {dropdownOptions &&
                  dropdownOptions[drawerInput?.name]?.map((option) => (
                    <MenuItem key={option?.value} value={option?.value}>
                      {customOptionsComponent &&
                      customOptionsComponent[drawerInput?.name] ? (
                        customOptionsComponent[drawerInput?.name](option)
                      ) : (
                        <ListItemText
                          disableTypography
                          primary={option?.label}
                          sx={{ fontSize: 13, margin: 0 }}
                        />
                      )}
                    </MenuItem>
                  ))}
              </Select>
              {errorInput === drawerInput?.name ? (
                <FormHelperText>Required field</FormHelperText>
              ) : null}
            </FormControl>
          );
        case 'checkboxDropdownInput':
          return (
            <FormControl
              style={{
                flex: 1,
                marginLeft: 5,
                marginRight: 5,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
              required={drawerInput?.required}
              error={errorInput === drawerInput?.name || false}
            >
              <InputLabel id="multiple-checkbox-label" style={{ fontSize: 13 }}>
                {drawerInput?.label}
              </InputLabel>
              <Select
                labelId="multiple-checkbox-label"
                multiple
                name={drawerInput?.name}
                id={drawerInput?.name}
                key={index}
                required={drawerInput?.required}
                value={formDetails[drawerInput?.name]?.value}
                onOpen={() =>
                  onOpenDropdown &&
                  onOpenDropdown[drawerInput?.name] &&
                  onOpenDropdown[drawerInput?.name]()
                }
                onChange={(e) =>
                  onChangeCheckboxDropdown &&
                  onChangeCheckboxDropdown(e, drawerInput?.name)
                }
                input={
                  <OutlinedInput
                    label={drawerInput?.label}
                    sx={{ fontSize: 13 }}
                    placeholder={drawerInput?.placeholder || ''}
                  />
                }
                renderValue={(selected) => selected.join(', ')}
                MenuProps={{
                  PaperProps: {
                    style: {
                      fontSize: 13,
                    },
                  },
                }}
                endAdornment={
                  refreshIcon && refreshIcon[drawerInput?.name]?.enable ? (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() =>
                          refreshIcon &&
                          refreshIcon[drawerInput?.name]?.onClick()
                        }
                        edge="end"
                        style={{ marginRight: 12 }}
                      >
                        <Icon
                          name="reload"
                          type="simple-line-icon"
                          size={18}
                          color={colors.gray.primary}
                        />
                      </IconButton>
                    </InputAdornment>
                  ) : (
                    <></>
                  )
                }
                style={{
                  borderRadius: '10px',
                }}
              >
                {dropdownLoading && dropdownLoading[drawerInput?.name] && (
                  <div style={{ flex: 1 }}>
                    <LoadingSpinner size={'small'} />
                  </div>
                )}
                {dropdownOptions &&
                  dropdownOptions[drawerInput?.name]?.map((option) => (
                    <MenuItem key={option?.value} value={option?.value}>
                      <Checkbox
                        checked={
                          formDetails[drawerInput?.name].indexOf(
                            option?.value,
                          ) > -1
                        }
                        style={{
                          padding: 0,
                          paddingRight: 6,
                        }}
                        size="small"
                      />
                      {customOptionsComponent &&
                      customOptionsComponent[drawerInput?.name] ? (
                        customOptionsComponent[drawerInput?.name](option)
                      ) : (
                        <ListItemText
                          disableTypography
                          primary={option?.label}
                          sx={{ fontSize: 13 }}
                        />
                      )}
                    </MenuItem>
                  ))}
              </Select>
              {errorInput === drawerInput?.name ? (
                <FormHelperText>Required field</FormHelperText>
              ) : null}
            </FormControl>
          );
        case 'datePicker':
          return (
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker
                label={drawerInput?.label}
                key={index}
                value={
                  formDetails[drawerInput?.name]
                    ? dayjs(formDetails[drawerInput?.name], 'DD/MM/YYYY')
                    : null
                }
                format="DD/MM/YYYY"
                onChange={(e: any) => {
                  onChangeDate && onChangeDate(e, drawerInput?.name);
                }}
                sx={{
                  marginLeft: '5px',
                  marginRight: '5px',
                  fontSize: '13px',
                  flex: 1,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  '& .MuiFormLabel-root': {
                    fontSize: 13,
                  },
                  '& .MuiOutlinedInput-root': {
                    fontSize: 13,
                    borderRadius: '10px', // Set your desired border radius here
                  },
                }}
                slotProps={{
                  textField: {
                    required: false,
                  },
                }}
              />
            </LocalizationProvider>
          );
        case 'dropdownSubInput':
          return (
            <FormControl
              style={{
                flex: 1,
                marginLeft: 5,
                marginRight: 5,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
              required={drawerInput?.required}
              error={errorInput === drawerInput?.name || false}
            >
              <InputLabel id="select-label" style={{ fontSize: 13 }}>
                {drawerInput?.label}
              </InputLabel>

              <p
                style={{
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  fontSize: 14,
                  position: 'absolute',
                  marginLeft: 15,
                }}
              >
                {formDetails[drawerInput?.name]?.label}
              </p>

              <Select
                labelId="select-label"
                name={drawerInput?.name}
                id={drawerInput?.name}
                key={index}
                required={drawerInput?.required}
                value={formDetails[drawerInput?.name]?.value}
                open={
                  sideDropdownShow.show &&
                  sideDropdownShow.id === drawerInput?.name
                }
                onOpen={() => {
                  setSideDropdownShow({ show: true, id: drawerInput?.name });
                  onOpenDropdown &&
                    onOpenDropdown[drawerInput?.name] &&
                    onOpenDropdown[drawerInput?.name]();
                }}
                onClose={() => {
                  setSideDropdownShow({ show: false, id: '' });
                }}
                onChange={(e) => {
                  // onChangeDropdown && onChangeDropdown(e, drawerInput?.name);
                }}
                input={
                  <OutlinedInput
                    label={drawerInput?.label}
                    sx={{ fontSize: 13 }}
                    placeholder={drawerInput?.placeholder || ''}
                  />
                }
                MenuProps={{
                  PaperProps: {
                    style: {
                      fontSize: 13,
                    },
                  },
                }}
                endAdornment={
                  refreshIcon && refreshIcon[drawerInput?.name]?.enable ? (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() =>
                          refreshIcon &&
                          refreshIcon[drawerInput?.name]?.onClick()
                        }
                        edge="end"
                        style={{ marginRight: 12 }}
                      >
                        <Icon
                          name="reload"
                          type="simple-line-icon"
                          size={18}
                          color={colors.gray.primary}
                        />
                      </IconButton>
                    </InputAdornment>
                  ) : (
                    <></>
                  )
                }
                style={{
                  borderRadius: '10px',
                }}
              >
                {dropdownLoading && dropdownLoading[drawerInput?.name] && (
                  <div style={{ flex: 1 }}>
                    <LoadingSpinner size={'small'} />
                  </div>
                )}
                {dropdownOptions &&
                  dropdownOptions[drawerInput?.name]?.map((option) => (
                    <div>
                      <MenuItem
                        key={option?.value}
                        value={option?.value}
                        onClick={(e) => {
                          setSideDropdown({ show: true, id: option?.value });
                          onOpenDropdown &&
                            drawerInput?.subInputType &&
                            onOpenDropdown[drawerInput?.subInputType] &&
                            onOpenDropdown[drawerInput?.subInputType](
                              option?.value,
                            );
                        }}
                      >
                        {customOptionsComponent &&
                        customOptionsComponent[drawerInput?.name] ? (
                          customOptionsComponent[drawerInput?.name](option)
                        ) : (
                          <ListItemText
                            disableTypography
                            primary={option?.label}
                            sx={{ fontSize: 13, margin: 0 }}
                          />
                        )}
                      </MenuItem>
                      {sideDropdown?.show &&
                        sideDropdown?.id === option?.value &&
                        renderSubTypeDropdown(
                          drawerInput?.subInputType ?? '',
                          option?.label,
                        )}
                    </div>
                  ))}
              </Select>

              {errorInput === drawerInput?.name ? (
                <FormHelperText>Required field</FormHelperText>
              ) : null}
            </FormControl>
          );
        case 'multiDropdownInput':
          return (
            <FormControl
              style={{
                flex: 1,
                marginLeft: 5,
                marginRight: 5,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
              required={drawerInput?.required}
              error={errorInput === drawerInput?.name || false}
            >
              <InputLabel
                id="select-label"
                style={{
                  fontSize: 13,

                  ...((selectedOptions &&
                    selectedOptions[drawerInput?.name] &&
                    selectedOptions[drawerInput?.name]?.length > 0) ||
                  dropDownFocus
                    ? {
                        transform: 'translate(14px, -6px) scale(0.75)',
                        backgroundColor: '#fff',
                        padding: '0 2px',
                        zIndex: 1,
                      }
                    : {}),
                }}
                shrink={
                  (selectedOptions &&
                    selectedOptions[drawerInput?.name] &&
                    selectedOptions[drawerInput?.name]?.length > 0) ||
                  dropDownFocus
                    ? true
                    : false
                }
              >
                {drawerInput?.label}
              </InputLabel>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  position: 'absolute',
                  top: 7,
                  left: 5,
                  flexWrap: 'wrap',
                  maxHeight: 50,
                  overflow: 'scroll',
                  width: '100%',
                }}
              >
                {selectedOptions &&
                  selectedOptions[drawerInput?.name] &&
                  selectedOptions[drawerInput?.name]?.length > 0 &&
                  selectedOptions[drawerInput?.name].map((item) =>
                    getTagItem(item.label, 12, theme?.enableEdit, false, () =>
                      onDelete(item.value, drawerInput?.name),
                    ),
                  )}
              </View>

              <Select
                labelId="select-label"
                name={drawerInput?.name}
                id={drawerInput?.name}
                key={index}
                required={drawerInput?.required}
                value={formDetails[drawerInput?.name]?.value}
                onOpen={() =>
                  onOpenDropdown &&
                  onOpenDropdown[drawerInput?.name] &&
                  onOpenDropdown[drawerInput?.name]()
                }
                onFocus={() => setDropDownFocus(true)}
                onBlur={() => setDropDownFocus(false)}
                onChange={(e) =>
                  onChangeDropdown && onChangeDropdown(e, drawerInput?.name)
                }
                input={
                  <OutlinedInput
                    label={drawerInput?.label}
                    sx={{ fontSize: 13 }}
                    placeholder={drawerInput?.placeholder || ''}
                  />
                }
                MenuProps={{
                  PaperProps: {
                    style: {
                      fontSize: 13,
                      minHeight: 378,
                      maxHeight: 378,
                    },
                  },
                }}
                endAdornment={
                  refreshIcon && refreshIcon[drawerInput?.name]?.enable ? (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() =>
                          refreshIcon &&
                          refreshIcon[drawerInput?.name]?.onClick()
                        }
                        edge="end"
                        style={{ marginRight: 12 }}
                      >
                        <Icon
                          name="reload"
                          type="simple-line-icon"
                          size={18}
                          color={colors.gray.primary}
                        />
                      </IconButton>
                    </InputAdornment>
                  ) : (
                    <></>
                  )
                }
                style={{
                  borderRadius: '10px',
                  minHeight: 57,
                }}
              >
                {customDropdown && customDropdown[drawerInput?.name]}
              </Select>
              {errorInput === drawerInput?.name ? (
                <FormHelperText>Required field</FormHelperText>
              ) : null}
            </FormControl>
          );
        case 'dropDonwWithCustomOption':
          return (
            <FormControl
              style={{
                flex: 1,
                marginLeft: 5,
                marginRight: 5,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
              required={drawerInput?.required}
              error={errorInput === drawerInput?.name || false}
            >
              <InputLabel id="select-label" style={{ fontSize: 13 }}>
                {drawerInput?.label}
              </InputLabel>
              <Select
                labelId="select-label"
                name={drawerInput?.name}
                id={drawerInput?.name}
                key={index}
                required={drawerInput?.required}
                value={formDetails[drawerInput?.name]?.value}
                onOpen={() =>
                  onOpenDropdown &&
                  onOpenDropdown[drawerInput?.name] &&
                  onOpenDropdown[drawerInput?.name]()
                }
                onChange={(e) =>
                  onChangeDropdown && onChangeDropdown(e, drawerInput?.name)
                }
                input={
                  <OutlinedInput
                    label={drawerInput?.label}
                    sx={{ fontSize: 13 }}
                    placeholder={drawerInput?.placeholder || ''}
                  />
                }
                MenuProps={{
                  PaperProps: {
                    style: {
                      fontSize: 13,
                      maxHeight: '22rem',
                      paddingTop: '8px',
                    },
                  },
                }}
                renderValue={() => formDetails[drawerInput?.name]?.label}
                endAdornment={
                  refreshIcon && refreshIcon[drawerInput?.name]?.enable ? (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() =>
                          refreshIcon &&
                          refreshIcon[drawerInput?.name]?.onClick()
                        }
                        edge="end"
                        style={{ marginRight: 12 }}
                      >
                        <Icon
                          name="reload"
                          type="simple-line-icon"
                          size={18}
                          color={colors.gray.primary}
                        />
                      </IconButton>
                    </InputAdornment>
                  ) : (
                    <></>
                  )
                }
                style={{
                  borderRadius: '10px',
                }}
              >
                {dropdownLoading && dropdownLoading[drawerInput?.name] ? (
                  <div style={{ flex: 1 }}>
                    <LoadingSpinner size={'small'} />
                  </div>
                ) : (
                  customDropdown && customDropdown[drawerInput?.name]
                )}
              </Select>
              {errorInput === drawerInput?.name ? (
                <FormHelperText>Required field</FormHelperText>
              ) : null}
            </FormControl>
          );

        default:
          return null;
      }
    };

    const drawerBlock = (block: DrawerBlock, index: number) => {
      return (
        <div
          id="drawerBlock"
          key={index}
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'row',
            marginBottom: 15,
          }}
        >
          {block?.customBlock &&
            customBlockComponent &&
            customBlockComponent[block?.customBlock]}
          {block?.inputs?.map((input, index) => {
            return renderInput(input, index);
          })}
        </div>
      );
    };

    const drawerSection = (section: DrawerSection, lastSection: boolean) => {
      return (
        <div
          id="drawerSection"
          style={{
            borderBottomWidth: 1,
            borderBottomColor: colors.grey.color,
            borderBottomStyle: lastSection ? 'hidden' : 'solid',
            paddingBottom: 25,
            marginBottom: 25,
          }}
        >
          <p
            style={{
              fontSize: 16,
              marginTop: 0,
              marginLeft: 5,
              display: 'flex',
              ...theme.fontConfig.bold,
            }}
          >
            {section?.sectionName}
            {customSectionHeaderComponent &&
              section?.sectionId &&
              customSectionHeaderComponent[section?.sectionId]}
          </p>

          {section?.blocks?.map((block, index) => {
            return drawerBlock(block, index);
          })}
        </div>
      );
    };

    const drawerForm = (tabSections: DrawerSection[]) => {
      return (
        <div
          id="drawerFormRoot"
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            overflowY: 'auto',
            paddingLeft: 15,
            paddingRight: 15,
            paddingTop: 20,
            paddingBottom: 20,
          }}
        >
          {tabSections?.map((section, index) => {
            if (section?.isCustomSection && section?.sectionId) {
              const customSection = (customSectionComponent &&
                customSectionComponent[section?.sectionId]) || (
                <div
                  style={{
                    flex: 1,
                  }}
                >
                  Default View
                </div>
              );
              return customSection;
            }
            return drawerSection(section, tabSections?.length === index + 1);
          })}
        </div>
      );
    };

    return {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text={tabHeading}
          icon={
            tabIcons ? (
              focus ? (
                tabIcons[index] ? (
                  <img src={tabIcons[index].focused} />
                ) : (
                  <img src={SHARED_SVGS.DetailsGreen} />
                )
              ) : tabIcons[index] ? (
                <img src={tabIcons[index].icon} />
              ) : (
                <img src={SHARED_SVGS.Details} />
              )
            ) : focus ? (
              <img src={SHARED_SVGS.DetailsGreen} />
            ) : (
              <img src={SHARED_SVGS.Details} />
            )
          }
        />
      ),
      tabView: drawerForm(tabSections),
    };
  });

  const inputValidator = () => {
    let isValid = true;
    let inputName = '';
    let inputLabel = '';
    let inputErrorMessage = '';

    const invalidate = (
      type: 'required' | 'invalid_value',
      inputName: string,
      inputLabel: string,
    ) => {
      isValid = false;
      inputErrorMessage =
        type === 'required'
          ? inputLabel + ' is a required field'
          : inputLabel + ' is invalid';
      setErrorInput(inputName);
      setErrorType(
        type === 'required' ? ErrorTypes.REQUIRED : ErrorTypes.INVALID_VALUE,
      );
    };

    for (const key of Object.keys(drawerConfig)) {
      const tabKey = key as DrawerKey;
      const tab = drawerConfig[tabKey];

      for (const section of tab?.sections || []) {
        for (const block of section?.blocks || []) {
          for (const input of block?.inputs || []) {
            inputName = input?.name;
            inputLabel = input?.label;
            const inputValueType = input?.inputValueType;
            const inputType = input?.inputType;
            const enteredValue =
              inputType === 'textInput' || inputType === 'datePicker'
                ? formDetails[inputName]
                : inputType === 'dropdownInput' ||
                    inputType === 'checkboxDropdownInput'
                  ? formDetails[inputName]?.value
                  : 'valid';
            console.log('enteredValue: ', enteredValue);
            if (
              input?.required &&
              (!enteredValue || enteredValue.length === 0)
            ) {
              invalidate('required', inputName, inputLabel);
            }
            if (isValid && inputValueType && enteredValue) {
              if (inputValueType === 'integer' && isNaN(Number(enteredValue))) {
                invalidate('invalid_value', inputName, inputLabel);
              } else if (
                inputValueType === 'mobileNumber' &&
                (isNaN(Number(enteredValue)) ||
                  enteredValue?.length < 10 ||
                  enteredValue?.length > 15)
              ) {
                invalidate('invalid_value', inputName, inputLabel);
              } else if (
                inputValueType === 'email' &&
                !emailValidate(enteredValue)?.success
              ) {
                invalidate('invalid_value', inputName, inputLabel);
              } else if (
                inputValueType === 'postalCode' &&
                (isNaN(Number(enteredValue)) || enteredValue?.length !== 6)
              ) {
                invalidate('invalid_value', inputName, inputLabel);
              }
            } else {
              setErrorInput('');
              setErrorType(undefined);
            }
            if (!isValid) {
              break;
            }
          }
          if (!isValid) {
            break;
          }
        }
        if (!isValid) {
          break;
        }
      }
      if (!isValid) {
        break;
      }
    }
    return {
      isValid: isValid,
      errorInput: inputName,
      errorInputName: inputLabel,
      errorMessage: inputErrorMessage,
    };
  };

  return { tabs, inputValidator };
};
