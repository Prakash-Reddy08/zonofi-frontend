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
    IFSCCode?: string;
    isUsedForCashBack?: boolean;
    isUsedForSettlement?: boolean;
    isDefault?: boolean;
    paymentNotificationtype?: PaymentNotificationtype;
    createdBy?: string;
    cfaCode?: string;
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
    paymentNotificationtype?: PaymentNotificationtype;
    createdBy?: string;
    cfaCode?: string;
  };
}

export interface GetAccountsRequest {
  params: {
    sellerWorkspaceId: string;
    workspaceId: string;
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

export interface HealtApiRequest {
  params: {
    sellerWorkspaceId: string;
    mode: 'UPI' | 'BANK';
  };
}

export enum PaymentNotificationtype {
  GeneratePaymentNotification = 'GeneratePaymentNotification',
  PaymentReminders = 'PaymentReminders',
  All = 'ALL',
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
    qrCodeUrl?: string;
  }[];
}

export interface BankAccountsEditDetails {
  accountHolderName: string;
  accountNumber: string;
  ifscCode: string;
  bankName: string;
  cfa: string;
  notificationType: PaymentNotificationtype | null;
}

export interface UpiIdEditingDetails {
  qrCodeImage?: File;
  beneficiary?: string;
  upiId: string;
  upiHolderName: string;
  phoneNumber?: string;
  isBeneficiaryVerified?: boolean;
}

export type PaymentMethodType =
  | ({ type: 'upi' } & GetAccountsReponse['upiAccounts'][number])
  | ({ type: 'bank' } & GetAccountsReponse['bankAccounts'][number]);
