import { ZoInputText, ZoSwitch } from '@zonofi/zo-components';
import React from 'react';
import { AddBankAccountDrawerBodyDropdown } from './add-bank-account-drawer-body-dropdown';
import { AddBankDetailsErrors, BankDetails } from '../../hooks/interface';

interface AddBankAccountDrawerBodyProps {
  companyName: string;
  addBankDetailsData: BankDetails;
  addBankDetailsErrors: AddBankDetailsErrors;
  handleBankDetailsChange: (
    field: keyof BankDetails,
    value: string | boolean
  ) => void;
}

export const AddBankAccountDrawerBody: React.FC<
  AddBankAccountDrawerBodyProps
> = ({
  companyName,
  addBankDetailsData,
  addBankDetailsErrors,
  handleBankDetailsChange,
}) => {
  return (
    <div className="add-bank-account-drawer-body">
      <div className="add-bank-account-drawer-body-content">
        <div className="add-bank-account-drawer-body-content-header">
          <span className="heading-text primary-font-semibold">
            Account details
          </span>
          <span className="subheading-text primary-font-regular">
            {`You'll need to link and conﬁrm your Bank Account before you can receive payments with ${companyName}`}
          </span>
        </div>
        <div className="add-bank-account-drawer-body-content-input">
          <span className="input-label primary-font-regular">
            Account Holder Name<span style={{ color: 'red' }}>*</span>
          </span>
          <ZoInputText
            name=""
            onBlur={(val: string) => {
              handleBankDetailsChange('accountHolderName', val);
            }}
            placeholder="Enter Account Holder Name"
            inputFieldProps={{
              style: {
                textTransform: 'uppercase',
              },
            }}
          />
        </div>
        <div className="add-bank-account-drawer-body-content-input">
          <span className="input-label primary-font-regular">
            Account Number<span style={{ color: 'red' }}>*</span>
          </span>
          <ZoInputText
            name=""
            error={!addBankDetailsErrors.accountNumber.success}
            onBlur={(val: string) => {
              handleBankDetailsChange('accountNumber', val);
            }}
            placeholder="Enter Account Number"
            helperText={
              !addBankDetailsErrors.accountNumber.success &&
              'Invalid Account Number'
            }
            inputType="number"
            showIcon={!addBankDetailsErrors.accountNumber.success}
            helperTextProps={{
              style: {
                color: 'red',
                textTransform: 'uppercase',
              },
            }}
          />
        </div>
        <div className="add-bank-account-drawer-body-content-input">
          <span className="input-label primary-font-regular">
            IFSC Code<span style={{ color: 'red' }}>*</span>
          </span>
          <ZoInputText
            name=""
            error={!addBankDetailsErrors.ifscCode.success}
            onBlur={(val: string) => {
              handleBankDetailsChange('ifscCode', val);
            }}
            placeholder="Enter IFSC Code"
            inputFieldProps={{
              style: {
                textTransform: 'uppercase',
              },
            }}
            helperText={
              !addBankDetailsErrors.ifscCode.success && 'Invalid IFSC Code'
            }
            showIcon={!addBankDetailsErrors.ifscCode.success}
            helperTextProps={{
              style: {
                color: 'red',
              },
            }}
          />
        </div>
        <AddBankAccountDrawerBodyDropdown
          addBankDetailsData={addBankDetailsData}
          handleBankDetailsChange={handleBankDetailsChange}
        />
        <div className="add-bank-account-drawer-body-content-default">
          <ZoSwitch
            checked={addBankDetailsData.isDefaultBankAccount}
            onClick={() => {
              handleBankDetailsChange(
                'isDefaultBankAccount',
                !addBankDetailsData.isDefaultBankAccount
              );
            }}
          />
          <span className="add-bank-account-drawer-body-content-default-text primary-font-regular">
            Set as Default Bank Account
          </span>
        </div>
      </div>
    </div>
  );
};
