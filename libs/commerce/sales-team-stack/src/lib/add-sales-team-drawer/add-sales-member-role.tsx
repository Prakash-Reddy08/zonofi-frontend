import { option, ZoSelect } from '@zonofi/zo-components';
import React from 'react';

interface AddSalesMemberRoleProps {
  teamMemberOptions: any;
}

export const AddSalesMemberRole: React.FC<AddSalesMemberRoleProps> = ({
  teamMemberOptions,
}) => {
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
        options={teamMemberOptions.map((eachTeam) => ({
          ...eachTeam,
          icon: () => <img src={eachTeam.icon} width={20} height={20} alt="" />,
        }))}
        value={undefined}
        onSelectValue={() => {}}
        placeholder={'Select'}
        customMenuItemStyles={{
          whiteSpace: 'normal',
          width: '100%',
          maxWidth: '365px',
          borderBottom: '1px solid #f0f0f0',
          paddingTop: '12px',
          paddingBottom: '12px',
        }}
        customMenuStyles={{
          paddingTop: '8px',
          paddingBottom: '8px',
        }}
      />
    </div>
  );
};
