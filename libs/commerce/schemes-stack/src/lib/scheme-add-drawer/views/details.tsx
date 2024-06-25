import React, { useContext, useMemo, useState } from 'react';
import {
  FormControl,
  FormControlLabel,
  FormLabel,
  Radio,
  RadioGroup,
  TextField,
} from '@mui/material';
import {
  Location,
  Product,
  getWorkspaceId,
  useAppSelector,
  useGetProductsListMutation,
  useLazyGetAllLocationsQuery,
} from '@zonofi/seller-rtk-store';
import { RadioButton, ThemeContext } from '@zonofi/shared';
import { SchemeDetails } from '../model';
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';

interface SchemeAddDrawerDetailsProps {
  schemeDetails: SchemeDetails;
  onChange: (val: string | Product | null | Location[], key: string) => any;
  onContinue: () => any;
  viewBlocks: string[];
  addViewBlock: (val: string) => any;
}

export const SchemeAddDrawerDetails: React.FC<SchemeAddDrawerDetailsProps> = ({
  schemeDetails,
  onChange,
  onContinue,
  viewBlocks,
  addViewBlock,
}) => {
  const { theme } = useContext(ThemeContext);
  const workspaceId = useAppSelector(getWorkspaceId);

  const [fetchCfas, fetchCfasResponse] = useLazyGetAllLocationsQuery();

  const onChangeInput = (
    val: string | Product | null | Location[],
    key: 'name' | 'code' | 'type'
  ) => {
    onChange(val, key);
  };

  const onOpenCfasDropdown = () => {
    fetchCfas({
      workspaceId: workspaceId,
      pageNo: 1,
      pageSize: 10,
    });
  };

  const onSearchCfas = (val: string) => {
    fetchCfas({
      workspaceId: workspaceId,
      pageNo: 1,
      pageSize: 10,
      searchKey: val,
    });
  };

  const schemeTypeOptions = [
    { value: 'discount', label: 'Discount' },
    { value: 'freeProduct', label: 'Free Product' },
  ];

  return (
    <div className="scheme-add-drawer-details scheme-drawer-section">
      <div className="scheme-drawer-block">
        <div className="scheme-add-input-wrapper fade-in-bottom">
          <span
            className="scheme-add-input-label"
            style={{ ...theme.fontConfig.semiBold }}
          >
            Enter the Scheme Name
          </span>
          <div className="scheme-add-inputs">
            <TextField
              variant="outlined"
              inputProps={{
                style: { fontSize: 13 },
                maxLength: 50,
              }}
              InputLabelProps={{ style: { fontSize: 13 } }}
              InputProps={{
                sx: { borderRadius: '10px' },
              }}
              label={'Scheme Name'}
              name={'name'}
              id={'name'}
              required={true}
              onChange={(e) => onChangeInput(e?.target?.value, 'name')}
              value={schemeDetails?.name}
              style={{
                // flex: 1,
                width: 280,
                marginLeft: 5,
                marginRight: 5,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
              error={false}
            />
            {viewBlocks?.length === 1 && (
              <button
                style={theme.fontConfig.semiBold}
                onClick={() => {
                  addViewBlock('code');
                }}
                className="scheme-add-inputs-btn"
              >
                Next
              </button>
            )}
          </div>
        </div>
        {viewBlocks?.includes('code') && (
          <div className="scheme-add-input-wrapper fade-in-bottom">
            <span
              className="scheme-add-input-label"
              style={{ ...theme.fontConfig.semiBold }}
            >
              Enter the Scheme Code
            </span>
            <div className="scheme-add-inputs">
              <TextField
                variant="outlined"
                inputProps={{
                  style: { fontSize: 13 },
                  maxLength: 50,
                }}
                InputLabelProps={{ style: { fontSize: 13 } }}
                InputProps={{
                  sx: { borderRadius: '10px' },
                }}
                label={'Scheme Code'}
                name={'code'}
                id={'code'}
                required={true}
                onChange={(e) => onChangeInput(e?.target?.value, 'code')}
                value={schemeDetails?.code}
                style={{
                  // flex: 1,
                  width: 280,
                  marginLeft: 5,
                  marginRight: 5,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                }}
                error={false}
              />
              {viewBlocks?.length === 2 && (
                <button
                  style={theme.fontConfig.semiBold}
                  onClick={() => {
                    addViewBlock('type');
                  }}
                  className="scheme-add-inputs-btn"
                >
                  Next
                </button>
              )}
            </div>
          </div>
        )}
      </div>
      {viewBlocks?.includes('type') && (
        <div className="scheme-drawer-block">
          <div className="scheme-add-input-wrapper fade-in-bottom">
            <span
              className="scheme-add-input-label"
              style={{ ...theme.fontConfig.semiBold }}
            >
              What type of scheme you want to create?
            </span>
            <div className="scheme-add-inputs">
              <div
                className="scheme-add-input-radio-wrapper"
                style={theme.fontConfig.regular}
                onClick={(e) => {
                  onChange('freeProduct', 'type');
                  addViewBlock('dates');
                }}
              >
                <Radio
                  checked={schemeDetails?.type === 'freeProduct'}
                  onChange={(e) => {
                    onChange((e?.target as HTMLInputElement).value, 'type');
                    addViewBlock('dates');
                  }}
                  value={'freeProduct'}
                  name="scheme-add-type"
                  inputProps={{ 'aria-label': 'free product' }}
                />
                <span className="scheme-add-radio-text">
                  <span>Free Product</span>
                  <span className="scheme-add-radio-subtext">
                    Buy X Get Y offers extra products (Y) free or discounted
                    when you purchase a specified number (X). For example, Buy
                    2, Get 1 Free gives one extra item free with two purchases.
                  </span>
                </span>
              </div>
              <div
                className="scheme-add-input-radio-wrapper"
                style={theme.fontConfig.regular}
                onClick={(e) => {
                  onChange('discount', 'type');
                  addViewBlock('dates');
                }}
              >
                <Radio
                  checked={schemeDetails?.type === 'discount'}
                  onChange={(e) => {
                    onChange((e?.target as HTMLInputElement).value, 'type');
                    addViewBlock('dates');
                  }}
                  value={'discount'}
                  name="scheme-add-type"
                  inputProps={{ 'aria-label': 'discount' }}
                />
                <span className="scheme-add-radio-text">
                  <span>Offer % Discount</span>
                  <span className="scheme-add-radio-subtext">
                    Offer % Discount gives a percentage off the original price.
                    For example, a 20% discount on a ₹50 item reduces the price
                    to ₹40.
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
      {viewBlocks?.includes('dates') && (
        <>
          <div className="scheme-drawer-block">
            <div className="scheme-add-input-wrapper fade-in-bottom">
              <span
                className="scheme-add-input-label"
                style={{ ...theme.fontConfig.semiBold }}
              >
                When would you like this scheme to become active?
              </span>
              <div className="scheme-add-inputs">
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DatePicker
                    label={'Start Date'}
                    value={
                      schemeDetails?.startDate
                        ? dayjs(schemeDetails?.startDate, 'DD/MM/YYYY')
                        : null
                    }
                    format="DD/MM/YYYY"
                    onChange={(e: any) => {
                      onChange(e, 'startDate');
                    }}
                    sx={{
                      marginLeft: '5px',
                      marginRight: '5px',
                      fontSize: '13px',
                      width: 280,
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
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DatePicker
                    label={'End Date'}
                    value={
                      schemeDetails?.endDate
                        ? dayjs(schemeDetails?.endDate, 'DD/MM/YYYY')
                        : null
                    }
                    format="DD/MM/YYYY"
                    onChange={(e: any) => {
                      onChange(e, 'endDate');
                    }}
                    sx={{
                      marginLeft: '5px',
                      marginRight: '5px',
                      width: 280,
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
              </div>
            </div>
          </div>
          <div>
            <button
              style={{
                ...theme.fontConfig.semiBold,
                marginLeft: 5,
              }}
              onClick={onContinue}
              className="scheme-add-inputs-btn"
            >
              Continue
            </button>
          </div>
        </>
      )}
    </div>
  );
};
