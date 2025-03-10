import React from 'react';
import {
  AddBankDetailsErrors,
  AddUpiIdsErrors,
  BankDetails,
  UpiIds,
} from '../common/interface';
import { AddBankDetailsDrawerBodyDropdown } from './add-bank-details-drawer-body-dropdown';
import { AddBankAccountDrawerBody } from '../add-bank-account-drawer';
import { AddUpiIdDrawerBody } from '../add-upi-id-drawer';

interface AddBankDetailsDrawerBodyProps {
  companyName: string;
  addBankDetailsData: BankDetails;
  addBankDetailsErrors: AddBankDetailsErrors;
  handleBankDetailsChange: (
    field: keyof BankDetails,
    value: string | boolean
  ) => void;
  addUpiIdsData: UpiIds;
  onQRCodeImageUpload: () => void;
  addUpiIdsErrors: AddUpiIdsErrors;
  handleUpiIdsChange: (field: keyof UpiIds, any) => void;
  addBankAccountDrawerOpen: boolean;
  addUpiIdDrawerOpen: boolean;
  dropdownItems: {
    text: string;
    icon: string;
    onClick: () => void;
  }[];
  isDropdownOpen: boolean;
  onDropdownClick: () => void;
}

export const AddBankDetailsDrawerBody: React.FC<
  AddBankDetailsDrawerBodyProps
> = ({
  companyName,
  addBankDetailsData,
  addBankDetailsErrors,
  handleBankDetailsChange,
  addUpiIdsData,
  addUpiIdsErrors,
  onQRCodeImageUpload,
  handleUpiIdsChange,
  addBankAccountDrawerOpen,
  addUpiIdDrawerOpen,
  dropdownItems,
  isDropdownOpen,
  onDropdownClick,
}) => {
  return (
    <div className="add-bank-details-drawer-body">
      <AddBankDetailsDrawerBodyDropdown
        isDropdownOpen={isDropdownOpen}
        onDropdownClick={onDropdownClick}
        selectedItem=""
        dropdownItems={dropdownItems}
      />
      {addBankAccountDrawerOpen && (
        <AddBankAccountDrawerBody
          companyName={''}
          addBankDetailsData={addBankDetailsData}
          addBankDetailsErrors={addBankDetailsErrors}
          handleBankDetailsChange={handleBankDetailsChange}
        />
      )}
      {addUpiIdDrawerOpen && (
        <AddUpiIdDrawerBody
          companyName={companyName}
          addUpiIdsData={addUpiIdsData}
          addUpiIdsErrors={addUpiIdsErrors}
          onQRCodeImageUpload={onQRCodeImageUpload}
          handleUpiIdsChange={handleUpiIdsChange}
        />
      )}
    </div>
  );
};
