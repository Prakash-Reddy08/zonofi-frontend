import { SHARED_SVGS } from '@zonofi/shared';
import { ZoInputText, ZoSelect } from '@zonofi/zo-components';
import React from 'react';
import { AddBankAccountDrawerBodyDropdown } from './add-bank-account-drawer-body-dropdown';
import { BankDetails } from '../../hooks/interface';

interface AddBankAccountDrawerBodyProps {
  companyName: string;
  bankNameValue: string;
  setBankNameValue: React.Dispatch<React.SetStateAction<String>>;
  setAddBankDetailsData: React.Dispatch<React.SetStateAction<BankDetails>>;
}

export const AddBankAccountDrawerBody: React.FC<
  AddBankAccountDrawerBodyProps
> = ({
  companyName,
  bankNameValue,
  setBankNameValue,
  setAddBankDetailsData,
}) => {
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
              setAddBankDetailsData((prevData) => ({
                ...prevData,
                ['accountHolderName']: val,
              }));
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
              setAddBankDetailsData((prevData) => ({
                ...prevData,
                ['accountNumber']: val,
              }));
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
              setAddBankDetailsData((prevData) => ({
                ...prevData,
                ['ifscCode']: val,
              }));
            }}
            placeholder="Enter IFSC Code"
          />
        </div>
        <AddBankAccountDrawerBodyDropdown
          bankNameValue={bankNameValue}
          setBankNameValue={setBankNameValue}
          setAddBankDetailsData={setAddBankDetailsData}
        />
      </div>
    </div>
  );
};
