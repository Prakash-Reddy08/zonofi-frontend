import { IssueTransactionType, IssueStatus } from '@zonofi/seller-rtk-store';
import {
  ChannelCustomType,
  OrderSubTag,
  PaymentSubTag,
  SupportSubTag,
} from './enum';
import {
  Media,
  MessageAction,
  MsgTemplate,
  TemplateButtons,
} from '@zonofi/common';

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
  cSubType: string;
  cType: string;
  lastVisitedTimeToken: string;
  conversationTags: string[];
}

export const messageTagTypes = [
  'business',
  'personal',
  'urgent',
  null,
  '',
] as const;
export type MessageTagType = (typeof messageTagTypes)[number];

export const messageSubTagTypes = [
  ...Object.values(OrderSubTag),
  ...Object.values(PaymentSubTag),
  ...Object.values(SupportSubTag),
  'unknown',
  'null',
  '',
] as const;
export type MessageSubTagType = (typeof messageSubTagTypes)[number];

export interface MessageTagData {
  tag: MessageTagType;
  sub_tag: MessageSubTagType;
}

export interface ButtonPayload {
  customerId: string;
  entityId?: string;
  suggestions?: string[];
  status?: string;
  orderType?: string;
  formAnswerId?: string;
}

export interface ExtractedMessageProperties {
  originalTemplate: any;
  text: string;
  data: any;
  type: string;
  media: Media[];
  inviteId?: string;
  fileUrl?: string;
  formAnswerId?: string;
  formId?: string;
  channelId: string;
  actions: MessageAction;
}

export interface TemplateProcessResult {
  template?: MsgTemplate;
  templateButtons?: TemplateButtons[];
  currentTemplateName?: string;
  isProcessed: boolean;
}
