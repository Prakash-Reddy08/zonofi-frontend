import { FileUploadOutput } from '@zonofi/common';
import { PaymentNotificationtype } from '@zonofi/seller-rtk-store';

export interface ValidationResult {
  error?: string;
  success: boolean;
}

export interface BankDetails {
  accountHolderName?: string;
  accountNumber?: string;
  confirmAccountNumber?: string;
  ifscCode?: string;
  bankName?: string;
  // isDefaultBankAccount: boolean;
  paymentNotificationtype?: PaymentNotificationtype | null;
  cfa?: CFAOption;
}

export interface UpiIds {
  qrCodeImage?: FileUploadOutput;
  beneficiary?: string;
  upiId?: string;
  upiAccountHolderName?: string;
  mobileNo?: string;
  isBeneficiaryVerified?: boolean;
  // isDefaultUpi: boolean;
  paymentNotificationtype?: PaymentNotificationtype | null;
  cfa?: CFAOption;
  qrCodeUrl?: string;
}

export interface BankDetailsState {
  drawerOpen: boolean;
  isDropdownOpen: boolean;
  showToastMessage: boolean;
  toastMessage: string;
  companyName: string;
  addBankDetailsDrawerOpen: boolean;
  addBankAccountDrawerOpen: boolean;
  addBankDetailsData: BankDetails;
  addBankDetailsErrors: AddBankDetailsErrors;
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
  // isDefaultBankAccount?: ValidationResult;
  paymentNotificationtype?: ValidationResult;
}

export interface AddUpiIdsErrors {
  qrCodeImage?: ValidationResult;
  beneficiary?: ValidationResult;
  upiId?: ValidationResult;
  upiAccountHolderName?: ValidationResult;
  mobileNo?: ValidationResult;
  isBeneficiaryVerified?: ValidationResult;
  // isDefaultUpi: ValidationResult;
  paymentNotificationtype?: ValidationResult;
}

export interface CFAOption {
  name: string;
  label: string;
}

export enum ToastType {
  WARNING = 'WARNING',
  DANGER = 'DANGER',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}
export interface ToastMsg {
  toast: boolean;
  toastType: ToastType;
  msg: string;
  title: string;
  extraComponents?: JSX.Element | null;
}
