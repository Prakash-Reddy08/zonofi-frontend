import React from 'react';
import {
  AddBankDetailsErrors,
  AddUpiIdsErrors,
  BankDetails,
  CFAOption,
  UpiIds,
} from '../common/interface';
import { AddBankDetailsDrawerBodyDropdown } from './add-bank-details-drawer-body-dropdown';
import { AddBankAccountDrawerBody } from '../add-bank-account-drawer';
import { AddUpiIdDrawerBody } from '../add-upi-id-drawer';
import { AddBankAccountDrawerBodyUseFor } from '../add-bank-account-drawer/add-bank-account-drawer-body-usefor';
import { AddBankAccountDrawerBodyCfa } from '../add-bank-account-drawer/add-bank-account-drawer-body-cfa';

interface AddBankDetailsDrawerBodyProps {
  selectedItem: string;
  setSelectedItem: React.Dispatch<React.SetStateAction<string>>;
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
  closeDropdown: () => void;
  onDropdownClick: () => void;
  isPaymentAdviseChecked: boolean;
  paymentAdviseClick: () => void;
  isPaymentRemindersChecked: boolean;
  paymentReminderClick: () => void;
  cfaOptions: CFAOption[];
  selectedCfaOption: CFAOption;
  setSelectedCfaOption: React.Dispatch<React.SetStateAction<CFAOption>>;
}

export const AddBankDetailsDrawerBody: React.FC<
  AddBankDetailsDrawerBodyProps
> = ({
  selectedItem,
  setSelectedItem,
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
  closeDropdown,
  onDropdownClick,
  isPaymentAdviseChecked,
  paymentAdviseClick,
  isPaymentRemindersChecked,
  paymentReminderClick,
  cfaOptions,
  selectedCfaOption,
  setSelectedCfaOption,
}) => {
  return (
    <div className="add-bank-details-drawer-body">
      <AddBankDetailsDrawerBodyDropdown
        isDropdownOpen={isDropdownOpen}
        closeDropdown={closeDropdown}
        onDropdownClick={onDropdownClick}
        selectedItem={selectedItem}
        setSelectedItem={setSelectedItem}
        dropdownItems={dropdownItems}
      />
      {addBankAccountDrawerOpen && (
        <AddBankAccountDrawerBody
          companyName={companyName}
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
      <AddBankAccountDrawerBodyUseFor
        isPaymentAdviseChecked={isPaymentAdviseChecked}
        paymentAdviseClick={paymentAdviseClick}
        isPaymentRemindersChecked={isPaymentRemindersChecked}
        paymentReminderClick={paymentReminderClick}
        handleBankDetailsChange={handleBankDetailsChange}
        addBankDetailsData={addBankDetailsData}
      />
      <AddBankAccountDrawerBodyCfa
        cfaOptions={cfaOptions}
        selectedCfaOption={selectedCfaOption}
        handleBankDetailsChange={handleBankDetailsChange}
        addBankDetailsData={addBankDetailsData}
      />
    </div>
  );
};
