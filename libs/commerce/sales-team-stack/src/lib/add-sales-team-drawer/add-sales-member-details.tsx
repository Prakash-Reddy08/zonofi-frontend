import { ZoInputText } from '@zonofi/zo-components';
import React from 'react';
import './add-sales-team-drawer.scss';
import {
  SalesTeamDetailsList,
  TeamMemberDataValidationType,
} from './interface';
import { splitPhoneNumber } from '@zonofi/common';

interface AddSalesMemberDetailsProps {
  addSalesTeamDetails: SalesTeamDetailsList;
  updateSalesTeamDetails: (key: string, value: string) => void;
  teamMemberDataValidation: TeamMemberDataValidationType;
  openMemberDrawer: {
    open: boolean;
    drawer: 'New' | 'Edit';
  };
  digitMaxCount: number;
}

export const AddSalesMemberDetails: React.FC<AddSalesMemberDetailsProps> = ({
  addSalesTeamDetails,
  updateSalesTeamDetails,
  teamMemberDataValidation,
  openMemberDrawer,
  digitMaxCount,
}) => {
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
        value={addSalesTeamDetails?.name}
        showIcon={teamMemberDataValidation['name'].error}
        error={teamMemberDataValidation['name'].error}
        helperText={
          teamMemberDataValidation['name']?.error
            ? teamMemberDataValidation['name']?.message
            : ''
        }
        helperTextProps={{
          style: {
            color: 'red',
          },
        }}
        inputFieldProps={{
          name: 'Full Name',
          onChange: (e) => updateSalesTeamDetails('name', e.target.value),
          type: 'text',
          style: { padding: '8px 0px' },
        }}
        placeholder="Enter"
      />

      <ZoInputText
        title="Mobile Number"
        inputVariant="phone"
        required={true}
        value={addSalesTeamDetails.mobile}
        showIcon={teamMemberDataValidation['mobile'].error}
        error={teamMemberDataValidation['mobile'].error}
        helperText={
          teamMemberDataValidation['mobile']?.error
            ? teamMemberDataValidation['mobile']?.message
            : ''
        }
        helperTextProps={{
          style: {
            color: 'red',
          },
        }}
        placeholder="Enter Mobile Number"
        disabled={false}
        inputFieldProps={{
          name: 'mobile',
          style: { padding: '8px 0px' },
          maxLength: digitMaxCount,
          onChange: (e: { target: { value: string } }) => {
            const value = e.target.value.replace(/\D/g, ''); // Remove non-numeric characters
            console.log(value, 'eesss ');
            if (value.length <= 15) {
              // Allow only up to 10 digits
              updateSalesTeamDetails('mobile', value);
            }
          },
        }}
        endAdornment={
          <span style={{ fontSize: '12px', color: '#8C8C8C' }}>
            {addSalesTeamDetails?.mobile.length}/{digitMaxCount}
          </span>
        }
        name="mobile2"
        onBlur={() => {}}
        // onBlur={(text) => {
        //   const value = text.replace(/\D/g, ''); // Remove non-numeric characters
        //   if (value.length <= 15) {
        //     // Allow only up to 10 digits
        //     updateSalesTeamDetails('mobile', value);
        //   }
        // }}
      />

      <ZoInputText
        title="Email"
        name={''}
        onBlur={() => {}}
        required={false}
        placeholder="Enter Email id"
        helperTextProps={{
          style: {
            color: 'red',
          },
        }}
        inputFieldProps={{
          name: 'email',
          style: { padding: '8px 0px' },
          value: addSalesTeamDetails.email,
          onChange: (e: { target: { value: string } }) => {
            updateSalesTeamDetails('email', e.target.value);
          },
        }}
      />
      <ZoInputText
        title="Employee Code"
        placeholder="Enter"
        disabled={openMemberDrawer?.drawer === 'Edit'}
        showIcon={teamMemberDataValidation['code'].error}
        error={teamMemberDataValidation['code'].error}
        helperText={
          teamMemberDataValidation['code']?.error
            ? teamMemberDataValidation['code']?.message
            : ''
        }
        helperTextProps={{
          style: {
            color: 'red',
          },
        }}
        inputFieldProps={{
          name: 'code',
          value: addSalesTeamDetails?.code,
          style: { padding: '8px 0px' },
          onChange: (e: { target: { value: string } }) =>
            updateSalesTeamDetails('code', e.target.value),
          maxLength: 10,
          className: 'zo-uppercase-input',
        }}
        required={true}
        name="code"
        onBlur={() => {}}
      />
    </div>
  );
};
