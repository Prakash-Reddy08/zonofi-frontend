export interface FormValue {
  value?: any;
  key: string;
  isValid?: boolean;
}

export interface ChannelMetadata {
  id: string;
  description?: string;
  latestMessage?: string;
  latestMessageTimeToken?: string;
  latestTransactionMessage?: string;
  channelName: string;
  type: string;
  isActive: boolean;
  hasPriceListEnquiry: boolean;
  latestWaMessageTimeToken?: string;
  sellerWorkspaceId?: string;
  profilePic?: string;
  action?: string;
  customerId?: string;
  customerName?: string;
  companyName?: string;
  transactionType?: string;
  issueStatus?: string;
  phoneNumber?: string;
}

export interface ThreadListItem extends ChannelMetadata {
  unreadCount: number;
  action?: string;
}

export interface UnreadMessageCount {
  type: string;
  count: number;
}
