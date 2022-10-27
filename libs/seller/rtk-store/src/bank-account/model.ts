export interface GetBankAccountResponse {
  bankAccounts: BankAccount[];
  statusCode: number;
  responseStatus: string;
}

export interface BankAccount {
  id: string;
  createdDate: string;
  updatedDate: string;
  workspaceId: string;
  accountNumber: string;
  accountHolderName: string;
  IFSCCode: string;
  bankName: string;
  bankCity: string;
  bankStateCode: string;
  bankCountryCode: string;
  utr: string;
  branch: string;
  micr: string;
  isUsedForCashBack: boolean;
  status: string;
  upiId: string;
}
