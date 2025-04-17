import React from 'react';
import {
  ZoDateTimePicker,
  ZoInputText,
  ZoInputTextArea,
  ZoSelect,
} from '@zonofi/zo-components';
import { ReviewAcceptFormData } from '../interface';
import { PaymentSummary } from './payment-summary';
import { getFormattedAmount } from '@zonofi/common';
import {
  PaymentModeEnum,
  PaymentModeMappingEnum,
} from '@zonofi/seller-rtk-store';
import { Skeleton } from '@mui/material';
import { SHARED_SVGS } from '@zonofi/shared';
import { spawn } from 'child_process';

interface PaymentDetailsProps {
  formData: ReviewAcceptFormData;
  onUpdateValue: (key: string, value: any) => void;
  viewMode: boolean;
  fieldPaymentModeMapping?: any;
  isImageParsing?: boolean;
  generateDocNumber?: () => void;
}

export const PaymentDetails: React.FC<PaymentDetailsProps> = ({
  formData,
  onUpdateValue,
  viewMode,
  fieldPaymentModeMapping,
  isImageParsing,
  generateDocNumber,
}) => {
  return (
    <div className="payment-details">
      <div className="payment-details-header">
        <div className="payment-details-header-left">
          <span className="primary-font-semibold seller-font-size-medium heading">
            Payment Details
          </span>
          <span className="primary-font-regular seller-font-size-regular sub-heading">
            The information below is pre-populated from the uploaded image
          </span>
        </div>
      </div>
      <div className="payment-details-body">
        {viewMode ? (
          <>
            <PaymentSummary
              label="Payment Mode"
              value={formData?.paymentMode}
            />
            <div className="payment-details-body-section">
              <PaymentSummary
                label="Date and Time"
                value={formData?.paymentDate}
              />
              <PaymentSummary
                label="Amount"
                value={getFormattedAmount(formData?.amountPaid)}
              />
            </div>
            <div className="payment-details-body-section">
              <PaymentSummary label="UPI ID" value={formData?.upiId} />
              <PaymentSummary label="UTR No" value={formData?.paymentRefCode} />
            </div>
            <PaymentSummary
              label="Narration"
              value={formData?.narration || '-'}
            />
          </>
        ) : isImageParsing ? (
          <div className="payment-details-body-loading">
            <Skeleton
              variant="rectangular"
              sx={{ marginTop: '10px', borderRadius: '6px' }}
              width="100%"
              height={35}
            />
            <div className="payment-details-body-loading-skeleton-container">
              <Skeleton
                variant="rectangular"
                sx={{ marginTop: '10px', flex: '1', borderRadius: '6px' }}
                height={35}
              />
              <Skeleton
                variant="rectangular"
                sx={{ marginTop: '10px', flex: '1', borderRadius: '6px' }}
                height={35}
              />
            </div>
            <div className="payment-details-body-loading-skeleton-container">
              <Skeleton
                variant="rectangular"
                sx={{ marginTop: '10px', flex: '1', borderRadius: '6px' }}
                height={35}
              />
              <Skeleton
                variant="rectangular"
                sx={{ marginTop: '10px', flex: '1', borderRadius: '6px' }}
                height={35}
              />
            </div>
            <Skeleton
              variant="rectangular"
              sx={{ marginTop: '10px', borderRadius: '6px' }}
              width="100%"
              height={35}
            />
          </div>
        ) : (
          <>
            <ZoSelect
              title="Payment Mode"
              options={Object.keys(PaymentModeEnum)?.map((option) => ({
                value: option,
                label: Object.fromEntries(
                  Object.entries(PaymentModeMappingEnum)
                )[option],
              }))}
              value={
                Object.fromEntries(Object.entries(PaymentModeMappingEnum))[
                  formData?.paymentMode
                ]
              }
              onSelectValue={(e) => onUpdateValue('paymentMode', e)}
              placeholder={'Cash'}
              customZoContainerStyle={{
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
              }}
            />
            <div className="payment-details-body-section">
              <ZoDateTimePicker
                label=""
                title="Date and Time"
                isRequired={true}
                onChange={(e) => onUpdateValue('paymentDate', e)}
                value={formData?.paymentDate}
                placeholder=""
                endAdornment={<img src={SHARED_SVGS.CalendarIcon} alt="" />}
              />
              <ZoInputText
                name="Amount"
                title="Amount"
                onBlur={() => {}}
                defaultValue="0"
                inputFieldProps={{
                  type: 'number',
                  onChange: (e) => {
                    onUpdateValue('amountPaid', e.target.value);
                  },
                  value: formData?.amountPaid,
                }}
                value={formData?.amountPaid}
                required={true}
                placeholder="4000"
                startAdornment={<span style={{ fontSize: '16px' }}>₹</span>}
              />
            </div>
            <div className="payment-details-body-section">
              <ZoInputText
                name="Doc Number"
                title="Doc Number"
                onBlur={() => {}}
                inputFieldProps={{
                  onChange: (e: { target: { value: string } }) => {
                    const value = e.target.value
                      .replace(/[^a-zA-Z0-9\s]/g, '')
                      .toUpperCase();
                    onUpdateValue('paymentRefCode', value);
                  },
                  value: formData?.paymentRefCode,
                }}
                value={formData?.paymentRefCode}
                required={true}
                placeholder="Doc Number"
              />
              <ZoButton
                onClick={() => generateDocNumber?.()}
                label={'Generate'}
                size="small"
                style={{
                  marginTop: '16px',
                }}
              />
            </div>
            {fieldPaymentModeMapping[
              formData?.paymentMode as PaymentModeEnum
            ]?.reduce((acc, item, index, array) => {
              if (index % 2 === 0) {
                acc.push(
                  <div className="payment-details-body-section" key={index}>
                    <ZoInputText
                      name={item.fieldName}
                      title={item.fieldName}
                      value={formData?.paymentMode}
                      inputFieldProps={{
                        name: item.fieldName,
                        //@ts-ignore
                        value: formData?.[item.fieldKey],
                        onChange: (e) =>
                          item.fieldKey === 'bankAccountNumber' &&
                          e.target.value.length < 15 &&
                          onUpdateValue(item.fieldKey, e.target.value),
                        type: 'text',
                      }}
                      placeholder="Enter"
                      required={item?.mandatory}
                      onFocus={() => {}}
                      onBlur={() => {}}
                      customZoInputContainerStyle={{
                        width: '48%',
                      }}
                    />
                    {array[index + 1] && (
                      <ZoInputText
                        name={array[index + 1].fieldName}
                        title={array[index + 1].fieldName}
                        value={formData?.paymentMode}
                        inputFieldProps={{
                          name: array[index + 1].fieldName,
                          //@ts-ignore
                          value: formData?.[array[index + 1].fieldKey],
                          onChange: (e) =>
                            array[index + 1].fieldKey === 'bankAccountNumber' &&
                            e.target.value.length < 15 &&
                            onUpdateValue(
                              array[index + 1].fieldKey,
                              e.target.value
                            ),
                          type: 'text',
                        }}
                        placeholder="Enter"
                        required={array[index + 1]?.mandatory}
                        onFocus={() => {}}
                        onBlur={() => {}}
                        customZoInputContainerStyle={{
                          width: '48%',
                        }}
                      />
                    )}
                  </div>
                );
              }
              return acc;
            }, [])}
            <ZoInputText
              name={'Doc Number'}
              title={'Doc Number'}
              value={formData?.paymentMode}
              inputFieldProps={{
                name: 'paymentRefCode',
                //@ts-ignore
                value: formData?.paymentRefCode,
                onChange: (e) =>
                  e.target.value.length < 15 &&
                  onUpdateValue('paymentRefCode', e.target.value),
                type: 'text',
              }}
              placeholder="Enter"
              required={true}
              onFocus={() => {}}
              onBlur={() => {}}
              endAdornment={
                <span
                  className="text-button primary-font-semibold"
                  onClick={() => generateDocNumber?.()}
                >
                  Generate
                </span>
              }
              customZoInputContainerStyle={{
                width: '48%',
              }}
            />
            <ZoInputTextArea
              title="Narration"
              value={formData?.narration}
              maxRows={2}
              onChange={(e) => {
                const value = e.target.value.replace(/[^a-zA-Z0-9\s]/g, '');
                onUpdateValue('narration', value);
              }}
              inputFieldProps={{
                value: formData?.narration,
                maxLength: 250,
              }}
              inputTextAreaStyle={{
                height: 'auto',
                minHeight: '60px',
                overflow: 'scroll',
              }}
            />
          </>
        )}
      </div>
    </div>
  );
};
