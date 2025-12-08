import { option, ZoSelect } from '@zonofi/zo-components';
import React from 'react';
import {
  SalesTeamDetailsList,
  TeamMemberDataValidationType,
} from './interface';

interface AddSalesMemberRoleProps {
  teamMemberOptions: any;
  addSalesTeamDetails: SalesTeamDetailsList;
  updateSalesTeamDetails: (key: string, value: string) => void;
  teamMemberDataValidation: TeamMemberDataValidationType;
  teamMemberType: any;
  action: string;
}

export const AddSalesMemberRole: React.FC<AddSalesMemberRoleProps> = ({
  teamMemberOptions,
  addSalesTeamDetails,
  updateSalesTeamDetails,
  teamMemberDataValidation,
  teamMemberType,
  action,
}) => {
  return (
    <div className="add-sales-member-role">
      <div className="add-sales-member-role-header">
        <span className="add-sales-member-role-header-title primary-font-semibold">
          Roles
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
        value={addSalesTeamDetails?.role}
        onSelectValue={(value) => {
          updateSalesTeamDetails('role', value);
        }}
        error={teamMemberDataValidation?.role?.error ?? false}
        helperText="Member Role Required"
        showIcon={teamMemberDataValidation?.role?.error ?? false}
        title={'Role'}
        required={true}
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
          height: '170px',
          overflowY: 'auto',
          paddingTop: '8px',
          paddingBottom: '8px',
        }}
      />
      {action === 'comms' && (
        <ZoSelect
          options={teamMemberType.map((eachTeam) => ({
            ...eachTeam,
            ...(eachTeam?.icon
              ? {
                  icon: () => (
                    <img src={eachTeam.icon} width={20} height={20} alt="" />
                  ),
                }
              : {}),
          }))}
          value={addSalesTeamDetails?.type}
          onSelectValue={(value) => {
            updateSalesTeamDetails('type', value);
          }}
          error={teamMemberDataValidation?.type?.error ?? false}
          helperText="Member Role Required"
          showIcon={teamMemberDataValidation?.type?.error ?? false}
          title={'Type'}
          required={true}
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
            height: '170px',
            overflowY: 'auto',
            paddingTop: '8px',
            paddingBottom: '8px',
          }}
        />
      )}
    </div>
  );
};
