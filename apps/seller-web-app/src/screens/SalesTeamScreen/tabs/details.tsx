import { InputText, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';

export const Details = () => {
  const { theme } = useContext(ThemeContext);
  return (
    <div className="detail-tab">
      <span
        style={{
          ...theme.fontConfig.semiBold,
          fontSize: '16px',
          color: '#1D1D22',
        }}
      >
        Team Member Details
      </span>
      <div className="detail-tab-personal-details">
        <InputText
          label="Full Name"
          name={'fullName'}
          placeholder="Provide Full Name"
          onBlur={() => {}}
          textFeildStyleProps={{ width: '400px' }}
        />
        <InputText
          label="Phone Number"
          name={'mobileNumber'}
          onBlur={() => {}}
          textFeildStyleProps={{ width: '400px' }}
        />
      </div>
      <InputText
        label="Email"
        name={'email'}
        onBlur={() => {}}
        textFeildStyleProps={{ width: '400px' }}
      />
      <div style={{ border: '1px solid #EEEFF2' }} />
      <span
        style={{
          ...theme.fontConfig.semiBold,
          fontSize: '16px',
          color: '#1D1D22',
        }}
      >
        Roles And Types
      </span>
    </div>
  );
};
