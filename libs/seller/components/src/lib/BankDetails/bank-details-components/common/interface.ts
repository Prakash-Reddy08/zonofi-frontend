export interface ValidationResult {
  error?: string;
  success: boolean;
}

export interface BankDetails {
  accountHolderName: string;
  accountNumber: string;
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
  isEditingDetails: boolean;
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
  beneficiary?: ValidationResult;
}

export interface AccountsData {
  bankAccounts: BankAccountsData[];
  upiIds: UpiIdsData[];
}

export interface BankAccountsData {
  id: string;
  createdDate: string;
  updatedDate: string;
  workspaceId: string;
  accountNumber: string;
  inviteId: string;
  accountHolderName: string;
  IFSCCode: string;
  bankName: string;
  bankCity: string;
  bankStateCode: string;
  bankCountryCode: string;
  utr: string;
  branch: string;
  micr: string;
  accessType: string;
  mobileNo: string;
  upiAccountHolderName: string;
  upiId: string;
  isUsedForSettlement: boolean;
  isUsedForCashBack: boolean;
  status: string;
  responsePayload: string;
  responseMsg: string;
  isDefault: boolean;
  docs: string;
}

export interface UpiIdsData {
  id: string;
  createdDate: string;
  updatedDate: string;
  workspaceId: string;
  accountNumber: string;
  inviteId: string;
  accountHolderName: string;
  IFSCCode: string;
  bankName: string;
  bankCity: string;
  bankStateCode: string;
  bankCountryCode: string;
  utr: string;
  branch: string;
  micr: string;
  accessType: string;
  mobileNo: string;
  upiAccountHolderName: string;
  upiId: string;
  isUsedForSettlement: boolean;
  isUsedForCashBack: boolean;
  status: string;
  responsePayload: string;
  responseMsg: string;
  isDefault: boolean;
  docs: string;
}
