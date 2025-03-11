export interface ValidationResult {
  error?: string;
  success: boolean;
}

export interface BankDetails {
  accountHolderName: string;
  accountNumber: string;
  confirmAccountNumber: string;
  ifscCode: string;
  bankName: string;
  isDefaultBankAccount: boolean;
}

export interface UpiIds {
  qrCodeImage?: File;
  beneficiary?: string;
  upiId: string;
  upiHolderName: string;
  phoneNumber?: string;
  isBeneficiaryVerified?: boolean;
  isDefaultUpi: boolean;
}

export interface BankDetailsState {
  isDropdownOpen: boolean;
  showToastMessage: boolean;
  toastMessage: string;
  addBankDetailsDrawerOpen: boolean;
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
  confirmAccountNumber?: ValidationResult;
  ifscCode?: ValidationResult;
  bankName?: ValidationResult;
  isDefaultBankAccount?: ValidationResult;
}

export interface AddUpiIdsErrors {
  qrCodeImage?: ValidationResult;
}

export interface CFAOption {
  name: string;
  label: string;
  id: string;
}
