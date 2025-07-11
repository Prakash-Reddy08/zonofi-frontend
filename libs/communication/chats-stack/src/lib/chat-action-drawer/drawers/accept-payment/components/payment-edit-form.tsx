import React from 'react';
import { PaymentDetails } from '../hooks/chat-action-accept-payment';
import { PaymentModeEnum } from '@zonofi/seller-rtk-store';
import { SHARED_SVGS, globalStyles } from '@zonofi/shared';
import { ZoDateTimePicker, ZoInputText, ZoSelect } from '@zonofi/zo-components';

interface PaymentEditFormProps {
  paymentDetails: PaymentDetails;
  onChange: (key: string, val: any) => void;
  fieldPaymentModeMapping: Record<PaymentModeEnum, any>;
}

const getImageIcon = (src: string, marginLeft?: string, size?: string) => {
  return (
    <img
      alt="icon"
      src={src}
      width={size || '20px'}
      height={size || '20px'}
      style={{ marginLeft: marginLeft || '8px', cursor: 'pointer' }}
    />
  );
};

export const PaymentEditForm: React.FC<PaymentEditFormProps> = ({
  paymentDetails,
  onChange,
  fieldPaymentModeMapping,
}) => {
  console.log('paymentDetails after i upload', paymentDetails);
  return (
    <div>
      <ZoSelect
        title="Payment Mode"
        value={paymentDetails?.paymentMode}
        options={Object.keys(PaymentModeEnum)?.map((option) => ({
          value: option,
          label: Object.fromEntries(Object.entries(PaymentModeEnum))[option],
        }))}
        placeholder="Select"
        onSelectValue={(value) => {
          onChange('paymentMode', value);
        }}
        singleSelect={true}
        required={true}
        disabled={false}
        customInputStyle={{ marginBottom: '16px' }}
      />
      <div
        style={{
          ...globalStyles.displayFlex,
          ...globalStyles.flexRowAlCenter,
          ...globalStyles.mB16,
        }}
      >
        <div style={{ ...globalStyles.mR10, width: '95%' }}>
          <ZoDateTimePicker
            title={'Payment Date and Time'}
            label={''}
            error={false}
            onChange={(val) => {
              onChange('paymentDate', val);
            }}
            value={paymentDetails?.paymentDate ?? ''}
            placeholder="Select"
            endAdornment={getImageIcon(SHARED_SVGS.CalendarIcon, '0px', '15px')}
            disablePast={false}
            isRequired
            inputFieldProps={{ padding: '8px 10px' }}
            dateFeildStyleProps={{ padding: '8px 10px' }}
          />
        </div>

        <ZoInputText
          name="Payment Amount"
          title="Payment Amount"
          value={paymentDetails?.paymentAmount}
          inputFieldProps={{
            name: 'Payment Amount',
            value: paymentDetails?.paymentAmount,
            onChange: (e) => onChange('paymentAmount', e.target.value),
            type: 'text',
          }}
          inputType={'number'}
          placeholder="Enter"
          startAdornment={
            <div
              style={{
                display: 'flex',
                ...globalStyles.flexRowAlCenter,
              }}
            >
              <img
                src={SHARED_SVGS.Rupee}
                style={{ width: 20, height: 13, ...globalStyles.mR4 }}
              />
              <div
                style={{
                  backgroundColor: '#D9D9D9',
                  height: '100%',
                  width: 1,
                }}
              />
            </div>
          }
          required={true}
          onFocus={() => {}}
          onBlur={() => {}}
        />
      </div>
      {/* <div style={{ ...globalStyles.mB16 }}>
        <ZoInputText
          name="Bank Transaction ID"
          title="Bank Transaction ID"
          value={paymentDetails?.paymentMode}
          inputFieldProps={{
            name: 'Bank Transaction ID',
            value: paymentDetails?.bankTransactionId,
            onChange: (e) => onChange('bankTransactionId', e.target.value),
            type: 'text',
          }}
          placeholder="Enter"
          required={true}
          onFocus={() => {}}
          onBlur={() => {}}
        />
      </div>
      <div style={{ ...globalStyles.mB16 }}>
        <ZoInputText
          name="UPI ID"
          title="UPI ID"
          value={paymentDetails?.paymentMode}
          inputFieldProps={{
            name: 'UPI ID',
            value: paymentDetails?.upiId,
            onChange: (e) => onChange('upiId', e.target.value),
            type: 'text',
          }}
          placeholder="Enter"
          required={true}
          onFocus={() => {}}
          onBlur={() => {}}
        />
      </div> */}
      {fieldPaymentModeMapping[
        paymentDetails?.paymentMode as PaymentModeEnum
      ]?.map((item, index) => (
        <div style={{ ...globalStyles.mB16 }}>
          <ZoInputText
            name={item.fieldName}
            title={item.fieldName}
            value={paymentDetails?.paymentMode}
            inputFieldProps={{
              name: item.fieldName,
              //@ts-ignore
              value: paymentDetails?.[item.fieldKey],
              onChange: (e) => onChange(item.fieldKey, e.target.value),
              type: 'text',
            }}
            placeholder="Enter"
            required={true}
            onFocus={() => {}}
            onBlur={() => {}}
          />
        </div>
      ))}
    </div>
  );
};
