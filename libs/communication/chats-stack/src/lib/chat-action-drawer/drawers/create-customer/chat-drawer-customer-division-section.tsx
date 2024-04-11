import React, { useContext, useMemo, useState } from 'react';
import { Autocomplete, SelectChangeEvent, TextField } from '@mui/material';
import { CustomerFormDetails } from '@zonofi/seller-rtk-store';
import {
  AvatarNameStatus,
  LoadingSpinner,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import { SVGS } from '@zonofi/commerce-design-system';
import Icon from 'react-native-easy-icon';

export const CustomerChatDrawerDivisionSection: React.FC<{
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

  // const onChangeCheckboxDropdown = (e: SelectChangeEvent<string[]>) => {
  //   setFormEdited(true);

  //   let selectedOption: {
  //     label: string[];
  //     value: string[];
  //   } = {
  //     label: [],
  //     value: [],
  //   };

  //   [...e?.target?.value]?.forEach((selectedVal: string) => {
  //     divisionDropdownOptions?.forEach((div) => {
  //       if (selectedVal === div?.value) {
  //         selectedOption?.value?.push(div?.value);
  //         selectedOption?.label?.push(div?.label);
  //       }
  //     });
  //   });

  //   setCustomerDetails({
  //     ...customerDetails,
  //     division: selectedOption,
  //   });
  // };

  const onSelectDivision = (selectedDivision: {
    label: string;
    value: string;
  }) => {
    setFormEdited(true);

    setCustomerDetails({
      ...customerDetails,
      division: [
        ...customerDetails?.division,
        {
          label: selectedDivision?.label,
          value: selectedDivision?.value,
        },
      ],
    });
  };

  const onDeleteDivision = (selectedDivisionValue: string) => {
    setFormEdited(true);

    setCustomerDetails({
      ...customerDetails,
      division: [
        ...customerDetails?.division?.filter(
          (div) => div?.value !== selectedDivisionValue
        ),
      ],
    });
  };

  const renderSelectedDivision = useMemo(() => {
    if (customerDetails?.division?.length === 0) {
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
          No Divisions Selected
        </span>
      );
    }
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          overflowY: 'auto',
          height: 250,
        }}
      >
        {customerDetails?.division?.map((div) => {
          return (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                margin: 8,
                marginLeft: 12,
                marginRight: 12,
              }}
            >
              <span
                style={{
                  fontSize: 14,
                  ...theme.fontConfig.regular,
                }}
              >
                {div?.label}
              </span>
              <span
                style={{
                  ...theme.fontConfig.semiBold,
                  color: theme.status.success,
                  fontSize: 14,
                  display: 'flex',
                }}
              >
                <img
                  src={SVGS.Approval}
                  style={{
                    marginRight: 6,
                  }}
                />
                Added
                <Icon
                  name="delete"
                  type="antdesign"
                  size={14}
                  style={{ marginLeft: 6 }}
                  color={colors.persianRed.color}
                  onPress={() => onDeleteDivision(div?.value)}
                />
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
      {/* <FormControl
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
      </FormControl> */}

      <Autocomplete
        disablePortal
        id={'division'}
        options={
          isFetching ? [{ label: '', value: '' }] : divisionDropdownOptions
        }
        onOpen={() => onOpenDivisionDropdown()}
        style={{
          marginLeft: 5,
          marginRight: 5,
          marginBottom: 5,
          fontFamily: theme.fontConfig.regular.fontFamily,
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            label={'Select Divisions'}
            inputProps={{
              ...params.inputProps,
              style: { fontSize: 13 },
            }}
            InputLabelProps={{
              ...params.InputLabelProps,
              style: {
                fontSize: 13,
              },
            }}
            InputProps={{
              ...params.InputProps,
              sx: { borderRadius: '10px' },
            }}
          />
        )}
        renderOption={(props, option) => {
          if (isFetching) {
            return <LoadingSpinner size={'small'} />;
          }
          return (
            <div
              key={props?.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: 5,
                paddingLeft: 10,
                paddingRight: 10,
              }}
            >
              <span style={{ fontSize: 15, ...theme.fontConfig.regular }}>
                {option?.label}
              </span>
              <div style={{ marginRight: 10 }}>
                {customerDetails?.division?.filter(
                  (selectedDivision) =>
                    selectedDivision?.value === option?.value
                )?.length !== 0 ? (
                  <span
                    style={{
                      ...theme.fontConfig.semiBold,
                      color: theme.status.success,
                      fontSize: 14,
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    <img
                      src={SVGS.Approval}
                      style={{
                        marginRight: 6,
                      }}
                    />
                    Added
                    <Icon
                      name="delete"
                      type="antdesign"
                      size={14}
                      style={{ marginHorizontal: 6 }}
                      color={colors.persianRed.color}
                      onPress={() => onDeleteDivision(option?.value)}
                    />
                  </span>
                ) : (
                  <span
                    onClick={() => onSelectDivision(option)}
                    style={{
                      ...theme.fontConfig.semiBold,
                      color: '#33A7E8',
                      cursor: 'pointer',
                      fontSize: 14,
                    }}
                  >
                    + Add
                  </span>
                )}
              </div>
            </div>
          );
        }}
      />
      {renderSelectedDivision}
    </div>
  );
};
