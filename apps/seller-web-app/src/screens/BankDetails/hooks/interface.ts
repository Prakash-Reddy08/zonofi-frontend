export interface BankDetails {
  accountHolderName: string;
  accountNumber: string;
  ifscCode: string;
  bankName: string;
}

export interface UpiIds {
  qrCodeImage?: File;
  beneficiary: string;
  isBeneficiaryVerified: boolean;
  isDefaultUpi: boolean;
}
