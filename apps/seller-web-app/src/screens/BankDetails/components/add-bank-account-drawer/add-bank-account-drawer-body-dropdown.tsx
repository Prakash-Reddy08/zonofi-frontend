import { SHARED_SVGS } from '@zonofi/shared';
import { ZoSelect } from '@zonofi/zo-components';
import React from 'react';
import { BankDetails } from '../../hooks/interface';

interface AddBankAccountDrawerBodyDropdownProps {
  bankNameValue: string;
  setBankNameValue: React.Dispatch<React.SetStateAction<String>>;
  setAddBankDetailsData: React.Dispatch<React.SetStateAction<BankDetails>>;
}

export const AddBankAccountDrawerBodyDropdown: React.FC<
  AddBankAccountDrawerBodyDropdownProps
> = ({ bankNameValue, setBankNameValue, setAddBankDetailsData }) => {
  const bankNames = ['HDFC Bank', 'ICICI Bank', 'Indian Bank', 'Axis Bank'];
  return (
    <div className="add-bank-account-drawer-body-content-dropdown">
      <span className="dropdown-label primary-font-regular">
        Bank Name<span style={{ color: 'red' }}>*</span>
      </span>
      <ZoSelect
        options={bankNames.map((bank) => ({
          value: bank,
          label: bank,
        }))}
        value={bankNameValue}
        onSelectValue={(val) => {
          setAddBankDetailsData((prevData) => ({
            ...prevData,
            ['bankName']: val,
          }));
        }}
        placeholder="Select Bank Name"
        startAdornment={<img src={SHARED_SVGS.BankIcon} />}
      />
    </div>
  );
};
