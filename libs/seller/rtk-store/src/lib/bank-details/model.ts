export interface CreateBankAccountRequest {
  bankAccountId: string;
  workspaceId: string;
  inviteId?: string;
  accountNumber: string;
  IFSCCode: string;
  isUsedForCashBack?: boolean;
  isUsedForSettlement?: boolean;
  isDefault: boolean;
  docs?: '';
}

export interface CreateUpiIdRequest {
  workspaceId: string;
  upiId: string;
  mobileNo?: string;
  isDefault?: boolean;
  isVerified?: boolean;
}