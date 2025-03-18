export interface CreateBankAccountRequest {
  params: {
    sellerWorkspaceId: string;
  };
  body: {
    id?: string;
    workspaceId: string;
    inviteId?: string;
    accountNumber?: string;
    accountHolderName?: string;
    bankName?: string;
    ifscCode?: string;
    isUsedForCashBack?: boolean;
    isUsedForSettlement?: boolean;
    isDefault?: boolean;
    notificationType?: PaymentNotificationtype;
    createdBy?: string;
    cfa?: string;
  };
}

export interface CreateUpiIdRequest {
  params: {
    sellerWorkspaceId: string;
  };
  body: {
    id?: string;
    workspaceId: string;
    upiId?: string;
    upiAccountHolderName?: string;
    mobileNo?: string;
    isDefault?: boolean;
    isVerified?: boolean;
    docs?: string;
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

export enum PaymentNotificationtype {
  GeneratePaymentNotification = 'GeneratePaymentNotification',
  PaymentReminders = 'PaymentReminders',
}


export interface GetAccountsReponse {
  bankAccounts: {
    id: string;
    bankName: string;
    accountNumber: string;
    accountHolderName: string;
    ifscCode: string;
  }[];
  upiAccounts: {
    id: string;
    upiId: string;
    mobileNo: string;
    upiAccountHolderName: string;
  }[];
}
