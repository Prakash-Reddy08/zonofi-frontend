import { ZoInputText, ZoSwitch } from '@zonofi/zo-components';
import React from 'react';
import { AddBankDetailsErrors, BankDetails } from '../common/interface';
import { SHARED_SVGS } from '@zonofi/shared';
import './add-bank-account-drawer.scss';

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
            error={!addBankDetailsErrors.accountHolderName?.success}
            onBlur={(val: string) => {
              handleBankDetailsChange('accountHolderName', val);
            }}
            value={addBankDetailsData.accountHolderName}
            placeholder="Enter Account Holder Name"
            showIcon={!addBankDetailsErrors.accountHolderName?.success}
            helperText={
              !addBankDetailsErrors.accountHolderName?.success &&
              addBankDetailsErrors.accountHolderName?.error
            }
            helperTextProps={{
              style: {
                color: 'red',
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
            error={!addBankDetailsErrors.accountNumber?.success}
            onBlur={(val: string) => {
              handleBankDetailsChange('accountNumber', val);
            }}
            value={addBankDetailsData.accountNumber}
            placeholder="Enter Account Number"
            helperText={
              !addBankDetailsErrors.accountNumber?.success &&
              addBankDetailsErrors.accountNumber?.error
            }
            inputType="number"
            showIcon={!addBankDetailsErrors.accountNumber?.success}
            helperTextProps={{
              style: {
                color: 'red',
              },
            }}
          />
        </div>
        <div className="add-bank-account-drawer-body-content-input">
          <span className="input-label primary-font-regular">
            Confirm Account Number<span style={{ color: 'red' }}>*</span>
          </span>
          <ZoInputText
            name=""
            error={!addBankDetailsErrors.confirmAccountNumber?.success}
            onBlur={(val: string) => {
              handleBankDetailsChange('confirmAccountNumber', val);
            }}
            placeholder="Enter Account Number"
            helperText={
              !addBankDetailsErrors.confirmAccountNumber?.success &&
              addBankDetailsErrors.confirmAccountNumber.error
            }
            inputType="number"
            showIcon={!addBankDetailsErrors.confirmAccountNumber?.success}
            helperTextProps={{
              style: {
                color: 'red',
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
            error={!addBankDetailsErrors.ifscCode?.success}
            onBlur={(val: string) => {
              handleBankDetailsChange('ifscCode', val);
            }}
            value={addBankDetailsData.ifscCode}
            placeholder="IFSC Code"
            helperText={
              !addBankDetailsErrors.ifscCode?.success &&
              addBankDetailsErrors.ifscCode?.error
            }
            showIcon={!addBankDetailsErrors.ifscCode?.success}
            helperTextProps={{
              style: {
                color: 'red',
              },
            }}
            inputFieldProps={{
              style: {
                textTransform: 'uppercase',
              },
            }}
          />
        </div>
        <div className="add-bank-account-drawer-body-content-input">
          <span className="input-label primary-font-regular">
            Bank Name<span style={{ color: 'red' }}>*</span>
          </span>
          <ZoInputText
            name=""
            onBlur={(val: string) => {
              handleBankDetailsChange('bankName', val);
            }}
            value={addBankDetailsData.bankName}
            placeholder="Enter Bank Name"
            startAdornment={<img src={SHARED_SVGS.BankIcon} alt="" />}
            error={!addBankDetailsErrors.bankName?.success}
            helperText={
              !addBankDetailsErrors.bankName?.success &&
              addBankDetailsErrors.bankName?.error
            }
            showIcon={!addBankDetailsErrors.bankName?.success}
            helperTextProps={{
              style: {
                color: 'red',
              },
            }}
          />
        </div>
        {/* <div className="add-bank-account-drawer-body-content-default">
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
        </div> */}
      </div>
    </div>
  );
};
