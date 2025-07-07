import { ZoInputText } from '@zonofi/zo-components';
import React from 'react';
import './add-sales-team-drawer.scss';

export const AddSalesMemberDetails: React.FC = () => {
  return (
    <div className="add-sales-member-details-container">
      <div className="add-sales-member-details-container-header">
        <span className="add-sales-member-details-container-header-title primary-font-semibold">
          Member Details
        </span>
        <span className="add-sales-member-details-container-header-text primary-font-regular">
          Get started by entering the team details you want to create.
        </span>
      </div>
      <ZoInputText
        name={'Full Name'}
        title="Full Name"
        onBlur={() => {}}
        required={true}
        placeholder="Enter"
      />

      <ZoInputText
        title="Mobile Number"
        startAdornment={
          <span style={{ fontSize: '14px', color: '#000' }}>+91</span>
        }
        required={true}
        placeholder="Enter Mobile Number"
        disabled={false}
        inputFieldProps={{
          name: 'mobile2',

          onChange: (e: { target: { value: string } }) => {
            const value = e.target.value.replace(/\D/g, ''); // Remove non-numeric characters
            if (value.length <= 10) {
              // Allow only up to 10 digits
              // handleInputChange('mobile2', value);
            }
          },
          maxLength: 10,
        }}
        endAdornment={
          <span style={{ fontSize: '12px', color: '#8C8C8C' }}>
            {/* {formData.mobile2?.length || 0}/10 */}
            0/10
          </span>
        }
        // onFocus={() => setIsFocused(true)}
        // onBlur={() => setIsFocused(false)}
        name="mobile2"
        onBlur={() => {}}
      />
      <ZoInputText
        title="Email"
        name={''}
        onBlur={() => {}}
        required={false}
        placeholder="Enter Email id"
        // onFocus={() => setIsFocused(true)}
        // onBlur={() => setIsFocused(false)}
        // showIcon={customerDetailsValidation['email'].error}
        // error={customerDetailsValidation['email'].error}
        // helperText={
        //   customerDetailsValidation['email']?.error
        //     ? customerDetailsValidation['email']?.message
        //     : ''
        // }
        helperTextProps={{
          style: {
            color: 'red',
          },
        }}
        inputFieldProps={{
          name: 'email',
          // value: formData.email,
          onChange: (e: { target: { value: string } }) => {},
        }}
      />
      <ZoInputText
        title="Employee Code"
        placeholder="Enter"
        // disabled={isEdit}
        // showIcon={customerDetailsValidation['code'].error}
        // error={customerDetailsValidation['code'].error}
        // helperText={
        //   customerDetailsValidation['code']?.error
        //     ? customerDetailsValidation['code']?.message
        //     : ''
        // }
        helperTextProps={{
          style: {
            color: 'red',
          },
        }}
        inputFieldProps={{
          name: 'code',
          // value: formData.code,
          // onChange: (e: { target: { value: string } }) =>
          //   handleInputChange('code', e.target.value),
          maxLength: 10,
          style: {
            textTransform: 'uppercase',
          },
        }}
        required={true}
        // onFocus={() => setIsFocused(true)}
        // onBlur={() => setIsFocused(false)}
        name="code"
        onBlur={() => {}}
      />
    </div>
  );
};
