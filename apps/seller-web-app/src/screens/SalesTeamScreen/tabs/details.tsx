import { InputText, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { useDetails } from '../hooks/useDetails';
import { MultiSelect } from '@zonofi/ui-components';
export const Details = () => {
  const { theme } = useContext(ThemeContext);
  const { roleOption, typeOption } = useDetails();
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
          title="Full Name"
          name={'fullName'}
          placeholder="Provide Full Name"
          onBlur={() => {}}
          textFeildStyleProps={{ width: '400px' }}
        />
        <InputText
          title="Phone Number"
          name={'mobileNumber'}
          placeholder="Phone Number"
          onBlur={() => {}}
          textFeildStyleProps={{ width: '400px' }}
        />
      </div>
      <InputText
        title="Email"
        name={'email'}
        placeholder="Email"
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
      <div className="detail-tab-role-and-types">
        <MultiSelect
          title="Roles"
          hideAvatar={true}
          options={roleOption}
          value={undefined}
          onSelectValue={(val) => {
            console.log(val);
          }}
          placeholder={'User Role'}
          customStyle={{ minHeight: '44px', width: '400px' }}
        />
        <MultiSelect
          title="Type"
          hideAvatar={true}
          singleSelect={true}
          options={typeOption}
          value={undefined}
          onSelectValue={() => {}}
          placeholder={'User Role'}
          customStyle={{ minHeight: '44px', width: '400px' }}
        />
      </div>
      <MultiSelect
        title="Select Division"
        hideAvatar={true}
        options={typeOption}
        value={undefined}
        onSelectValue={() => {}}
        placeholder={'User Role'}
        customStyle={{ minHeight: '44px', width: '400px' }}
      />
    </div>
  );
};
