import React, { useContext, useMemo, useState } from 'react';
import {
  Checkbox,
  FormControl,
  FormHelperText,
  InputLabel,
  ListItemText,
  MenuItem,
  OutlinedInput,
  Select,
  SelectChangeEvent,
} from '@mui/material';
import { CustomerFormDetails } from '@zonofi/seller-rtk-store';
import { LoadingSpinner, ThemeContext } from '@zonofi/shared';

export const CustomerDrawerDivisionSection: React.FC<{
  setFormEdited: (val: boolean) => any;
  customerDetails: CustomerFormDetails;
  setCustomerDetails: (val: CustomerFormDetails) => void;
  onOpenDivisionDropdown: () => any;
  divisionDropdownOptions: {
    value: string;
    label: string;
  }[];
  isFetching: boolean;
}> = ({
  setFormEdited,
  customerDetails,
  setCustomerDetails,
  onOpenDivisionDropdown,
  divisionDropdownOptions,
  isFetching,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [errorInput, setErrorInput] = useState('');

  const onChangeCheckboxDropdown = (e: SelectChangeEvent<string[]>) => {
    setFormEdited(true);

    let selectedOption: {
      label: string[];
      value: string[];
    } = {
      label: [],
      value: [],
    };

    [...e?.target?.value]?.forEach((selectedVal: string) => {
      divisionDropdownOptions?.forEach((div) => {
        if (selectedVal === div?.value) {
          selectedOption?.value?.push(div?.value);
          selectedOption?.label?.push(div?.label);
        }
      });
    });

    setCustomerDetails({
      ...customerDetails,
      division: selectedOption,
    });
  };

  const renderSelectedDivision = useMemo(() => {
    if (customerDetails?.division?.value?.length === 0) {
      return (
        <span
          style={{
            fontSize: 13,
            marginTop: 8,
            marginLeft: 14,
            color: 'rgb(170, 170, 170)',
            ...theme.fontConfig.regular,
          }}
        >
          No Divisions
        </span>
      );
    }
    return (
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          overflowY: 'auto',
        }}
      >
        {customerDetails?.division?.label?.map((label) => {
          return (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <span
                style={{
                  fontSize: 16,
                  marginTop: 8,
                  marginBottom: 8,
                  ...theme.fontConfig.regular,
                }}
              >
                {label}
              </span>
            </div>
          );
        })}
      </div>
    );
  }, [customerDetails]);

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'stretch',
      }}
    >
      <FormControl
        style={{
          marginBottom: 10,
          fontFamily: theme.fontConfig.regular.fontFamily,
        }}
        required={false}
        error={false}
      >
        <InputLabel id="multiple-checkbox-label" style={{ fontSize: 13 }}>
          Select a division
        </InputLabel>
        <Select
          labelId="multiple-checkbox-label"
          multiple
          name={'division'}
          id={'division'}
          key={1}
          required={false}
          value={customerDetails?.division?.value}
          onOpen={onOpenDivisionDropdown}
          onChange={(e) => onChangeCheckboxDropdown(e)}
          input={
            <OutlinedInput
              label={'Select a division'}
              sx={{ fontSize: 13 }}
              placeholder={'Select'}
            />
          }
          renderValue={(selected: string[]) => selected.join(', ')}
          MenuProps={{
            PaperProps: {
              style: {
                fontSize: 13,
                maxHeight: 250,
              },
            },
          }}
          style={{
            borderRadius: '10px',
          }}
        >
          {isFetching && (
            <div style={{ flex: 1 }}>
              <LoadingSpinner size={'small'} />
            </div>
          )}
          {divisionDropdownOptions?.map((option) => (
            <MenuItem key={option?.value} value={option?.value}>
              <Checkbox
                checked={
                  customerDetails?.division?.value?.indexOf(option?.value) > -1
                }
                style={{
                  padding: 0,
                  paddingRight: 6,
                }}
                size="small"
              />
              <ListItemText
                disableTypography
                primary={option?.label}
                sx={{ fontSize: 13 }}
              />
            </MenuItem>
          ))}
        </Select>
        {errorInput ? <FormHelperText>Required field</FormHelperText> : null}
      </FormControl>
      {renderSelectedDivision}
    </div>
  );
};
