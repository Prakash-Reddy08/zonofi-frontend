import { SHARED_SVGS } from '@zonofi/shared';
import { ZoInputText, ZoSelect, ZoSwitch } from '@zonofi/zo-components';
import React from 'react';
import { AddBankAccountDrawerBodyDropdown } from './add-bank-account-drawer-body-dropdown';
import { BankDetails } from '../../hooks/interface';

interface AddBankAccountDrawerBodyProps {
  companyName: string;
  addBankDetailsData: BankDetails;
  handleBankDetailsChange: (
    field: keyof BankDetails,
    value: string | boolean
  ) => void;
}

export const AddBankAccountDrawerBody: React.FC<
  AddBankAccountDrawerBodyProps
> = ({ companyName, addBankDetailsData, handleBankDetailsChange }) => {
  const bankNames = ['HDFC Bank', 'ICICI Bank', 'Indian Bank', 'Axis Bank'];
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
          />
        </div>
        <div className="add-bank-account-drawer-body-content-input">
          <span className="input-label primary-font-regular">
            Account Number<span style={{ color: 'red' }}>*</span>
          </span>
          <ZoInputText
            name=""
            onBlur={(val: string) => {
              handleBankDetailsChange('accountNumber', val);
            }}
            placeholder="Enter Account Number"
          />
        </div>
        <div className="add-bank-account-drawer-body-content-input">
          <span className="input-label primary-font-regular">
            IFSC Code<span style={{ color: 'red' }}>*</span>
          </span>
          <ZoInputText
            name=""
            onBlur={(val: string) => {
              handleBankDetailsChange('ifscCode', val);
            }}
            placeholder="Enter IFSC Code"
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
