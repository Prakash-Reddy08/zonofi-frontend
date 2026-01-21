import React from 'react';
import {
  ZoDateTimePicker,
  ZoInputText,
  ZoInputTextArea,
  ZoSelect,
} from '@zonofi/zo-components';
import { InputType, ReviewAcceptFormData } from '../interface';
import { PaymentSummary } from './payment-summary';
import { getFormattedAmount } from '@zonofi/common';
import {
  InvoiceStatusEnum,
  PaymentModeEnum,
  PaymentModeMappingEnum,
} from '@zonofi/seller-rtk-store';
import { Skeleton } from '@mui/material';
import { SHARED_SVGS } from '@zonofi/shared';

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
  const fields =
    fieldPaymentModeMapping[formData?.paymentMode as PaymentModeEnum] ?? [];
  const rows: JSX.Element[] = [];
  const isDisable = formData?.status === InvoiceStatusEnum.PAYMENT_PENDING;

  for (let i = 0; i < fields.length; i += 2) {
    if (!fields[i]) continue;
    rows.push(
      <div className="payment-details-body-section" key={i}>
        <ZoInputText
          name={fields[i].fieldName}
          title={fields[i].fieldName}
          //@ts-ignore
          value={formData?.[fields[i].fieldKey]}
          inputFieldProps={{
            name: fields[i].fieldName,
            //@ts-ignore
            value: formData?.[fields[i].fieldKey],
            onChange: (e) => {
              let value = e.target.value;
              if (fields[i].inputType === InputType.ALPHABETIC) {
                value = value.replace(/[^/a-zA-Z\s]/g, '');
              } else if (fields[i].inputType === InputType.ALPHANUMERIC) {
                value = value.replace(/[^a-zA-Z0-9\s]/g, '');
              } else if (fields[i].inputType === InputType.NUMERIC) {
                value = value.replace(/[^0-9\s]/g, '');
              }
              if (!fields[i].minNoOfChar) {
                onUpdateValue(fields[i].fieldKey, value);
              } else if (
                fields[i].minNoOfChar &&
                value.length <= fields[i].minNoOfChar
              ) {
                onUpdateValue(fields[i].fieldKey, value);
              }
            },
            type: 'text',
          }}
          disabled={isDisable}
          placeholder="Enter"
          required={fields[i]?.mandatory}
          onFocus={() => {}}
          onBlur={() => {}}
          customZoInputContainerStyle={{ width: '48%' }}
        />

        {fields[i + 1] && (
          <ZoInputText
            name={fields[i + 1].fieldName}
            title={fields[i + 1].fieldName}
            value={formData?.paymentMode}
            inputFieldProps={{
              name: fields[i + 1].fieldName,
              //@ts-ignore
              value: formData?.[fields[i + 1].fieldKey],
              onChange: (e) => {
                let value = e.target.value;
                if (fields[i + 1].inputType === InputType.ALPHABETIC) {
                  value = value.replace(/[^/a-zA-Z\s]/g, '');
                } else if (fields[i + 1].inputType === InputType.ALPHANUMERIC) {
                  value = value.replace(/[^a-zA-Z0-9\s]/g, '');
                } else if (fields[i + 1].inputType === InputType.NUMERIC) {
                  value = value.replace(/[^0-9\s]/g, '');
                }
                if (!fields[i + 1].minNoOfChar) {
                  onUpdateValue(fields[i + 1].fieldKey, value);
                } else if (
                  fields[i + 1].minNoOfChar &&
                  value.length <= fields[i + 1].minNoOfChar
                ) {
                  onUpdateValue(fields[i + 1].fieldKey, value);
                }
              },
              type: 'text',
            }}
            disabled={isDisable}
            placeholder="Enter"
            required={fields[i + 1]?.mandatory}
            onFocus={() => {}}
            onBlur={() => {}}
            customZoInputContainerStyle={{ width: '48%' }}
          />
        )}
      </div>
    );
  }

  const docNumberInput = (
    <ZoInputText
      name={'Doc Number'}
      title={'Doc Number'}
      value={formData?.paymentMode}
      inputFieldProps={{
        name: 'paymentRefCode',
        //@ts-ignore
        value: formData?.paymentRefCode,
        onChange: (e) => onUpdateValue('paymentRefCode', e.target.value),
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
      disabled={isDisable}
      customZoInputContainerStyle={{ width: '48%' }}
    />
  );

  if (fields.length % 2 === 1) {
    const lastRow = rows[rows.length - 1];
    rows[rows.length - 1] = (
      <div className="payment-details-body-section" key="last-row">
        {lastRow.props.children}
        {docNumberInput}
      </div>
    );
  } else {
    rows.push(
      <div className="payment-details-body-section" key="doc-number">
        {docNumberInput}
      </div>
    );
  }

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
                value={getFormattedAmount(formData?.amountPaid, true)}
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
              disabled={isDisable}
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
                disabled={isDisable}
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
                inputVariant="currency"
                disabled={isDisable}
              />
            </div>
            {rows}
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
              disabled={isDisable}
            />
          </>
        )}
      </div>
    </div>
  );
};
