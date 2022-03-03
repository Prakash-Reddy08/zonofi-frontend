export interface bankAccountRequest {
  workspaceId: string;
  accountNumber: string;
  IFSCCode: string;
  isUsedForCashBack: boolean;
}

export interface bankAccountResponse {
  statusCode: number;
  message: string;
  subCode: string;
  responseStatus: string;
}
