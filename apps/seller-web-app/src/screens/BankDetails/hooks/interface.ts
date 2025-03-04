import { ValidationResult } from '@zonofi/common';

export interface BankDetails {
  accountHolderName: string;
  accountNumber: string;
  ifscCode: string;
  bankName: string;
  isDefaultBankAccount: boolean;
}

export interface UpiIds {
  qrCodeImage?: File;
  beneficiary: string;
  isBeneficiaryVerified: boolean;
  isDefaultUpi: boolean;
}

export interface BankDetailsState {
  isDropdownOpen: boolean;
  showToastMessage: boolean;
  toastMessage: string;
  addBankAccountDrawerOpen: boolean;
  addBankDetailsData: BankDetails;
  addBankDetailsErrors: { [key in keyof BankDetails]?: ValidationResult };
  isAddBankAccountAllowed: boolean;
  addUpiIdDrawerOpen: boolean;
  addUpiIdsData: UpiIds;
  addUpiIdsErrors: { [key in keyof UpiIds]?: ValidationResult };
  isAddUpiIdAllowed: boolean;
  isAdditionSuccess: boolean;
}

export interface AddBankDetailsErrors {
  accountHolderName?: ValidationResult;
  accountNumber?: ValidationResult;
  ifscCode?: ValidationResult;
  bankName?: ValidationResult;
  isDefaultBankAccount?: ValidationResult;
}

export interface AddUpiIdsErrors {
  qrCodeImage?: ValidationResult;
  beneficiary?: ValidationResult;
}
