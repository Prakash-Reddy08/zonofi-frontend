import { ZoSelect } from '@zonofi/zo-components';
import React from 'react';

export const AddSalesMemberRole: React.FC<any> = () => {
  return (
    <div className="add-sales-member-role">
      <div className="add-sales-member-role-header">
        <span className="add-sales-member-role-header-title primary-font-semibold">
          Role
        </span>
        <span className="add-sales-member-role-header-text primary-font-regular">
          Assign role to this team member
        </span>
      </div>
      <ZoSelect
        options={[]}
        value={undefined}
        onSelectValue={() => {}}
        placeholder={'Select'}
      />
    </div>
  );
};
