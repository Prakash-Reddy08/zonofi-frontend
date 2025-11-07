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

export interface GetBillingSummaryRequest {
  params: {
    sellerWorkspaceId: string;
  };
  body: {
    filters: {
      startDate: string;
      endDate: string;
      pageNo: number;
      pageSize: number;
    };
  };
}

export interface GetBillingSummaryResponse {
  activeCustomerReport: CustomerReport[];
  Balance: BalanceItem;
  transactionList: Transaction[];
  consumptionReport: ConsumptionReport;
  orderConsumptionReport: OrderConsumptionReport;
  perOrderPrice: string;
  expiresOn: string;
  page: number;
  size?: number;
  totalCount: number;
  CurrencyCode: string;
}

export interface BalanceItem {
  balance?: number;
  balanceType: 'transactions' | 'consumptions';
  amount: number;
  totalCredit: number;
  id: string;
  workspaceId: string;
  createdDate: string;
  updatedDate: string;
}

export interface Transaction {
  direction: 'CR' | 'DR';
  amount: number;
  absoluteAmount: number;
  transactionType: string;
  balanceType: string;
  additionalTransactionDetails: AdditionalTransactionDetails | null;
  expiresOn: string | null;
  transactionDate: string;
  closingBalance: number;
}

export interface CustomerReport {
  workspaceId: string;
  activeCustomersCount: string;
}

export interface AdditionalTransactionDetails {
  ordersCount: string;
  transactionDate: string;
  workspaceId: string;
  auth_conversation_charge: number;
  auth_conversation_count: number;
  date: string;
  marketing_conversation_charge: number;
  marketing_conversation_count: number;
  projectId: number;
  service_conversation_charge: number;
  service_conversation_count: number;
  total_conversation_charge: number;
  total_conversation_count: number;
  utility_conversation_charge: number;
  utility_conversation_count: number;
  whatsAppId: string;
  count: number;
}

export interface ConsumptionReport {
  total_auth_conversation_count: number;
  total_marketing_conversation_count: number;
  total_utility_conversation_count: number;
  total_service_conversation_count: number;
  total_auth_conversation_charge: string;
  total_marketing_conversation_charge: string;
  total_utility_conversation_charge: string;
  total_service_conversation_charge: string;
  total_count: number;
  total_charge: string;
}

export interface OrderConsumptionReport {
  sellerWorkspaceId: string;
  totalOrderCount: string;
  amountSpent: string;
}
