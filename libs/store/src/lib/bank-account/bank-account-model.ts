export interface CreateBankAccountRequest {
  workspaceId: string;
  accountNumber: string;
  IFSCCode: string;
  isUsedForCashBack: boolean;
}

export interface CreateBankAccountResponse {
  statusCode: number;
  message: string;
  subCode: string;
  responseStatus: string;
}

export interface GetBankAccountResponse {
  bankAccounts: BankAccount[]
  statusCode: number
  responseStatus: string
}

export interface BankAccount {
  id: string
  createdDate: string
  updatedDate: string
  workspaceId: string
  accountNumber: string
  accountHolderName: string
  IFSCCode: string
  bankName: string
  bankCity: string
  bankStateCode: string
  bankCountryCode: string
  utr: string
  branch: string
  micr: string
  isUsedForCashBack: boolean
  status: string
  upiId?: string
}

//Expected Model - can be changed
export interface UPIAccountRequest {
  id: string
  name : string
  upiId: string
}

export interface CreateUpiAccountRequest {
  workspaceId: string;
  upiId: string;
}

export interface CreateUpiAccountResponse {
  data: Data
  statusCode: number
  responseStatus: string
}

export interface Data {
  workspaceId?: string
  upiId?: string
}

