import { IssueTransactionType, IssueStatus } from '@zonofi/seller-rtk-store';
import {
  ChannelCustomType,
  OrderSubTag,
  PaymentSubTag,
  SupportSubTag,
} from './enum';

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
  type: ChannelCustomType;
  latestMessage?: string;
  latestWaMessageTimeToken?: string;
  phone?: string;
  action?: string;
  issueStatus?: IssueStatus;
  sellerWorkspaceId?: string;
  tags: string;
  updatedAt: string;
  lastVisitedTimeToken: string;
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

export const messageTagTypes = [
  'business',
  'personal',
  'urgent',
  null,
  '',
] as const;
export type MessageTagType = typeof messageTagTypes[number];

export const messageSubTagTypes = [
  ...Object.values(OrderSubTag),
  ...Object.values(PaymentSubTag),
  ...Object.values(SupportSubTag),
  'unknown',
  'null',
  '',
] as const;
export type MessageSubTagType = typeof messageSubTagTypes[number];

export interface MessageTagData {
  tag: MessageTagType;
  sub_tag: MessageSubTagType;
}
