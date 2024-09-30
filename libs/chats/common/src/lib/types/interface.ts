import { IssueTransactionType } from '@zonofi/seller-rtk-store';

export interface ChannelMetaData {
  id: string;
  customer_code: string;
  customer_companyName: string;
  customer_id: string;
  customer_name: string;
  description: string;
  latestMessageTimeToken: string;
  title: string;
  transactionType?: IssueTransactionType;
  type: ThreadType;
  latestMessage?: string;
  latestWaMessageTimeToken?: string;
  phone?: string;
  action?: string;
  issueStatus?: IssueStatus;
  hasLatestOrder?: boolean;
  orderAction?: string;
  invoiceAction?: string;
  hasLatestInvoice?: boolean;
  hasPriceListEnquiry?: boolean;
  priceListAction?: string;
  hasLatestPayment?: boolean;
  paymentAction?: string;
  hasLatestCampaign?: boolean;
  campaignAction?: string;
  hasLatestDispatch?: boolean;
  dispatchAction?: string;
  sellerWorkspaceId?: string;
}

enum TransactionType {
  Dispatch = 'dispatch',
  Invoice = 'invoice',
  Order = 'order',
  Unknown = 'unknown',
}

enum ThreadType {
  Customerthread = 'customerthread',
  Groupthread = 'groupthread',
  Issuethread = 'issuethread',
}

enum IssueStatus {
  Closed = 'closed',
  Open = 'open',
}
