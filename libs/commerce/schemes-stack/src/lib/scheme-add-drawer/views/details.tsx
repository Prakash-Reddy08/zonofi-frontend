import React, { useContext, useMemo } from 'react';
import { Radio, TextField } from '@mui/material';
import { Location, Product } from '@zonofi/seller-rtk-store';
import { ThemeContext, colors } from '@zonofi/shared';
import { SchemeDetails } from '../model';
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterMoment } from '@mui/x-date-pickers/AdapterMoment';
import moment, { Moment } from 'moment';
import { SVGS } from '@zonofi/commerce-design-system';
import { isUndefined } from 'lodash';
import { getFormattedAmount } from '@zonofi/common';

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

  const onChangeInput = (
    val: string | Product | null | Location[],
    key: 'name' | 'code' | 'type'
  ) => {
    onChange(val, key);
  };

  const disableStartDate = useMemo(() => {
    return (
      new Date(schemeDetails?.startDate) < new Date() &&
      !isUndefined(schemeDetails?.id)
    );
  }, [schemeDetails]);

  return (
    <div className="scheme-add-drawer-details scheme-drawer-section">
      <div className="scheme-drawer-block">
        <div className="scheme-add-input-wrapper fade-in-bottom">
          <span
            className="scheme-add-input-label"
            style={{ ...theme.fontConfig.semiBold }}
          >
            What would you like to name the scheme?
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
            {viewBlocks?.length === 1 && schemeDetails?.name?.length !== 0 && (
              <span
                style={{
                  ...theme.fontConfig.semiBold,
                  color: colors.linkColor.color,
                }}
                onClick={() => {
                  addViewBlock('code');
                }}
                className="scheme-add-inputs-next-btn"
              >
                Done
              </span>
            )}
            {viewBlocks?.includes('code') && (
              <div className=" fade-in-bottom" style={{ display: 'flex' }}>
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
                  disabled={schemeDetails?.id ? true : false}
                />

                {viewBlocks?.length === 2 &&
                  schemeDetails?.code?.length !== 0 && (
                    <span
                      style={{
                        ...theme.fontConfig.semiBold,
                        color: colors.linkColor.color,
                      }}
                      onClick={() => {
                        addViewBlock('type');
                      }}
                      className="scheme-add-inputs-next-btn"
                    >
                      Done
                    </span>
                  )}
              </div>
            )}
          </div>
        </div>
      </div>
      {viewBlocks?.includes('type') && (
        <>
          <div className="scheme-divider" />
          <div className="scheme-drawer-block">
            <div className="scheme-add-input-wrapper fade-in-bottom">
              <span
                className="scheme-add-input-label"
                style={{ ...theme.fontConfig.semiBold }}
              >
                What type of scheme would you like to create?
              </span>
              <div className="scheme-add-inputs">
                <div
                  className="scheme-add-input-radio-wrapper"
                  style={theme.fontConfig.regular}
                  onClick={(e) => {
                    if (schemeDetails?.id) {
                      return;
                    }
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
                    disabled={schemeDetails?.id ? true : false}
                  />
                  <span className="scheme-add-radio-text">
                    <span
                      className="scheme-add-radio-head-text"
                      style={{ ...theme.fontConfig.semiBold }}
                    >
                      <img src={SVGS.SchemeFreeProduct} />
                      Free Product
                    </span>
                    <span className="scheme-add-radio-subtext">
                      <b>Buy X Get Y</b> offers extra products (Y) free or
                      discounted when you purchase a specified number (X). For
                      example, <b>Buy 2, Get 1 Free</b> gives one extra item
                      free with two purchases.
                    </span>
                  </span>
                </div>
                <div
                  className="scheme-add-input-radio-wrapper"
                  style={theme.fontConfig.regular}
                  onClick={(e) => {
                    if (schemeDetails?.id) {
                      return;
                    }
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
                    disabled={schemeDetails?.id ? true : false}
                  />
                  <span className="scheme-add-radio-text">
                    <span
                      className="scheme-add-radio-head-text"
                      style={{ ...theme.fontConfig.semiBold }}
                    >
                      <img src={SVGS.SchemeDiscount} />
                      Offer % Discount
                    </span>
                    <span className="scheme-add-radio-subtext">
                      <b>Offer % Discount</b> gives a percentage off the
                      original price. For example, a 20% discount on a{' '}
                      {getFormattedAmount(50)} item reduces the price to{' '}
                      {getFormattedAmount(40)}.
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
      {viewBlocks?.includes('dates') && (
        <>
          <div className="scheme-divider" />
          <div className="scheme-drawer-block">
            <div className="scheme-add-input-wrapper fade-in-bottom">
              <span
                className="scheme-add-input-label"
                style={{ ...theme.fontConfig.semiBold }}
              >
                When would you like this scheme to become active?
              </span>
              <div className="scheme-add-inputs">
                <LocalizationProvider dateAdapter={AdapterMoment}>
                  <DatePicker
                    label={'Activation Date'}
                    disablePast={!disableStartDate}
                    value={
                      schemeDetails?.startDate
                        ? moment(schemeDetails?.startDate).utc()
                        : null
                    }
                    format="DD/MM/YYYY"
                    onChange={(e: Moment | null) => {
                      if (e) {
                        let val = e.format('YYYY-MM-DD');
                        onChange(val, 'startDate');
                      }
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
                    disabled={disableStartDate}
                  />
                </LocalizationProvider>
                <LocalizationProvider dateAdapter={AdapterMoment}>
                  <DatePicker
                    label={'End Date'}
                    disablePast
                    value={
                      schemeDetails?.endDate
                        ? moment(schemeDetails?.endDate).utc()
                        : null
                    }
                    format="DD/MM/YYYY"
                    onChange={(e: any) => {
                      if (e) {
                        let val = e.format('YYYY-MM-DD');
                        onChange(val, 'endDate');
                      }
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
          {schemeDetails?.startDate && schemeDetails?.endDate && (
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
          )}
        </>
      )}
    </div>
  );
};
