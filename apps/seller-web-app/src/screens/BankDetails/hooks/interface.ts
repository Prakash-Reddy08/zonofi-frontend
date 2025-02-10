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
