import { IssueTransactionType, IssueStatus } from '@zonofi/seller-rtk-store';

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
  last_message_time_token?: string;
  phone?: string;
  action?: string;
  issueStatus?: IssueStatus;
  sellerWorkspaceId?: string;
  tags: string;
  updatedAt: string;
}


enum ThreadType {
  Customerthread = 'customerthread',
  Groupthread = 'groupthread',
  Issuethread = 'issuethread',
}

export interface BannerProps {
  displayText: string;
  icon: string;
  color: string;
}
