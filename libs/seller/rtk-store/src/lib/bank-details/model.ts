export interface CreateBankAccountRequest {
  params: {
    sellerWorkspaceId: string;
  };
  body: {
    bankAccountId?: string;
    workspaceId: string;
    inviteId?: string;
    accountNumber: string;
    accountHolderName: string;
    bankName: string;
    IFSCCode: string;
    isUsedForCashBack?: boolean;
    isUsedForSettlement?: boolean;
    isDefault: boolean;
    docs?: '';
  };
}

export interface CreateUpiIdRequest {
  params: {
    sellerWorkspaceId: string;
  };
  body: {
    workspaceId: string;
    upiId: string;
    upiAccountHolderName: string;
    mobileNo?: string;
    isDefault?: boolean;
    isVerified?: boolean;
  };
}

export interface GetAccountsRequest {
  params: {
    sellerWorkspaceId: string;
  };
}

export interface GetOneAccountRequest {
  params: {
    sellerWorkspaceId: string;
    id: string;
  };
}

export interface DeleteBankAccountRequest {
  params: {
    sellerWorkspaceId: string;
  };
  id: string;
}

export interface DeleteUpiIdRequest {
  params: {
    sellerWorkspaceId: string;
  };
  id: string;
}
