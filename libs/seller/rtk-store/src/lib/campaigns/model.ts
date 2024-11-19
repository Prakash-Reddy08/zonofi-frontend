import { string } from 'prop-types';
import { getProductsDetailsResponse, ProductVariantAttribute } from '../orders';
import { Product } from '../products';

export enum PublishStatus {
  PUBLISHED = 'Published',
  NOT_PUBLISHED = 'Not Published',
}
export enum CampaignActionType {
  'CREATE_CAMPAIGN' = 'Create Campaign',
  'CAMPAIGN_EDIT' = 'Campaign Edit',
  'CUSTOMER_EDIT' = 'Customer Edit',
  'PRODUCT_EDIT' = 'Product Edit',
}

export enum CampaignMessageStatus {
  IMPRESSIONS = 'IMPRESSIONS',
  SUCCESS = 'SUCCESS',
  ORDERED = 'ORDERED',
  ENGAGED = 'ENGAGED',
  SETUP_ERROR = 'SETUP_ERROR',
  RATE_LIMIT_HIT = 'RATE_LIMIT_HIT',
  SYSTEM_ERROR = 'SYSTEM_ERROR',
  NUMBER_ERROR = 'NUMBER_ERROR',
}

export enum CampaignMessageEnum {
  MESSAGE_SENT = 'MESSAGE_SENT',
  MESSAGE_DELIVERED = 'MESSAGE_DELIVERED',
  MESSAGE_SEEN = 'MESSAGE_SEEN',
  SYSTEM_ERROR = 'SYSTEM_ERROR',
  NUMBER_ERROR = 'NUMBER_ERROR',
  SETUP_ERROR = 'SETUP_ERROR',
  RATE_LIMIT_HIT = 'RATE_LIMIT_HIT',
  SPAM_RATE_LIMIT_HIT = 'SPAM_RATE_LIMIT_HIT',
  TOO_MANY_REQUEST = 'TOO_MANY_REQUEST',
  INVALID_REQUEST = 'INVALID_REQUEST',
  UNKNOWN_ERROR = 'UNKNOWN_ERROR',
  INVALID_RECIPIENT = 'INVALID_RECIPIENT',
  INCAPABLE_RECIPIENT = 'INCAPABLE_RECIPIENT',
  RECIPIENT_BLOCKED = 'RECIPIENT_BLOCKED',
  UNSUPPORTED_MESSAGE = 'UNSUPPORTED_MESSAGE',
  MEDIA_DOWNLOAD_ERROR = 'MEDIA_DOWNLOAD_ERROR',
  MEDIA_UPLOAD_ERROR = 'MEDIA_UPLOAD_ERROR',
  REENGAGEMENT_ERROR = 'REENGAGEMENT_ERROR',
  INVALID_PARAM = 'INVALID_PARAM',
  MISSING_PARAM = 'MISSING_PARAM',
  INVALID_PARAM_VALUE = 'INVALID_PARAM_VALUE',
  TEMPLATE_ERROR = 'TEMPLATE_ERROR',
  TEMPLATE_PARAM_ERROR = 'TEMPLATE_PARAM_ERROR',
  TEMPLATE_NOT_FOUND = 'TEMPLATE_NOT_FOUND',
  TEMPLATE_TEXT_TOO_LONG = 'TEMPLATE_TEXT_TOO_LONG',
  INVALID_TEMPLATE_NAMESPA = 'INVALID_TEMPLATE_NAMESPACE',
  MESSAGE_PENDING_TOO_LONG = 'MESSAGE_PENDING_TOO_LONG',
  MESSAGE_EXPIRED = 'MESSAGE_EXPIRED',
  MESSAGE_TOO_LONG = 'MESSAGE_TOO_LONG',
  WEBHOOK_ERROR = 'WEBHOOK_ERROR',
  SECTION_COUNT_ERROR = 'SECTION_COUNT_ERROR',
  ROWS_COUNT_ERROR = 'ROWS_COUNT_ERROR',
  PRODUCT_COUNT_ERROR = 'PRODUCT_COUNT_ERROR',
  CATALOGUE_NOT_FOUND = 'CATALOGUE_NOT_FOUND',
  CATALOGUE_NOT_LINKED = 'CATALOGUE_NOT_LINKED',
  MISSING_PRODUCT = 'MISSING_PRODUCT',
  PRODUCT_NOT_FOUND = 'PRODUCT_NOT_FOUND',
  PRODUCT_COMPLIANCE_ERROR = 'PRODUCT_COMPLIANCE_ERROR',
  INVALID_HEADER = 'INVALID_HEADER',
  MISSING_COMPLIANCE = 'MISSING_COMPLIANCE',
  CHAR_POLICY_VIOLATION = 'CHAR_POLICY_VIOLATION',
  RESTRICTED_BY_META = 'RESTRICTED_BY_META',
  engaged = 'engaged',
  ordered = 'ordered',
}

export interface CreateCampaignRequest {
  workspaceId: string;
  sellerWorkspaceId: string;
  body: any;
}

interface MessageBody {
  name: string;
  description: string;
  productVariants: string[];
}
interface Message {
  message: string;
  method: string;
  body: MessageBody;
}
export interface CampaignItem {
  id: string;
  createdDate: string;
  updatedDate: string;
  code: string;
  name: string;
  customers: customer[];
  description: string;
  channelId: number;
  productVariants: getProductsDetailsResponse[];
  productVariantAttribute: ProductVariantAttribute;
  assets: campaginAsset[];
  metric: metric;
  status: PublishStatus;
}

interface customer {
  createdAt: string;
  updatedAt: string;
  campaignId: string;
  customerId: string;
  isSent: boolean;
  id: number;
  customer: any;
}

export interface CreateCampaignResponse {
  statusCode: number;
  message: Message | string;
  id: string;
  data: CampaignItem;
}

export interface CampaignListRequest {
  workspaceId: string;
  sellerWorkspaceId: string;
  params?: {
    pageNo?: number;
    pageSize?: number;
    searchKeyword?: string;
    startDate?: string;
    endDate?: string;
    sort?: string;
    order?: string;
  };
}

export interface campaginAsset {
  id: number;
  createdAt: string;
  updatedAt: string;
  name: string;
  type: string;
  mimeType: string;
  width: number;
  height: number;
  fileSize: number;
  source: string;
  preview: string;
  focalPoint: {
    x: number;
    y: number;
  };
}

export interface CampaignListResponse {
  statusCode: number;
  message: string;
  data: CampaignItem[];
  totalCount: number;
  startRecord: number;
  endRecord: number;
}

export interface metric {
  target: number;
  engaged: number;
  id: string;
  impressions: number;
  ordered: number;
  sent: number;
  roi: number;
}

export interface CampaignResponse {
  statusCode: number;
  message: string;
  data: CampaignItem;
}

export interface CampaignRequest {
  campaignId: string;
  workspaceId: string;
  customerId?: string;
  sellerWorkspaceId: string;
}
interface UpdateCampaignBodyRequest {
  name?: string;
  type?: string;
  description?: string;
  productVariants?: number[];
}

export interface UpdateCampaignRequest {
  campaignId: string;
  workspaceId: string;
  sellerWorkspaceId: string;
  body: UpdateCampaignBodyRequest;
}

interface User {
  firstName: string;
  lastName: string;
  mobile: string;
  email: string;
  id: string;
}

interface Product_ {
  name: string;
  price: number;
  qty: number;
}

interface Data {
  id: string;
  name: string;
  description: string;
  type: string;
  sellerName: string;
  assetUrl: string;
  products: Product_[];
}

interface Conversation {
  id: any;
}

export interface SendChannelCampaignRequest {
  sellerWorkspaceId: string;
  message: {
    _id: string;
    type: string;
    sId: string;
    cId: string;
    cAt: number;
    user: User;
    data: Data;
    intent: string;
    workspaceId: string;
    conversation: Conversation;
    chnType: string;
    _v: number;
    source: string;
  };
  channelId: string;
}

export interface SendChannelCampaignResponse {}

export interface CampaignType {
  id: number;
  title: string;
  description: string;
  selected: boolean;
  first?: boolean;
  last?: boolean;
  value: string;
}

interface FunnelCount {
  number: number;
  percentage: number;
}

export interface CampaignDetails {
  campaignName: string;
  status: PublishStatus;
  customerCount: number;
  productCount: number;
  createdDate: string;
  publishedDate: string;
  description: string;
  type: string;
  productView: string;
  source: string;
  campaignFunnel: {
    deliveredCount: FunnelCount;
    sentCount: FunnelCount;
    engagedCount: FunnelCount;
    orderedCount: FunnelCount;
    seenCount: FunnelCount;
    MESSAGE_DELIVERED: FunnelCount;
    MESSAGE_SENT: FunnelCount;
    MESSAGE_SEEN: FunnelCount;
    MESSAGE_ENGAGED: FunnelCount;
  };
  returnOnInvestments: {
    campaignBudget: number;
    totalReturn: number;
  };
}

interface MetricDataItem {
  dateTime: string;
  description: string;
}



export type MetricData = Record<CampaignMessageEnum, MetricDataItem>

export interface CampaignDetailsResponse {
  statusCode: number;
  message: string;
  data: CampaignDetails;
}

export interface CampaignDetailsRequest {
  campaignId: string;
  workspaceId: string;
  sellerWorkspaceId: string;
}

export interface CampaignCustomer {
  firmName: string;
  phoneNumber: string;
  inviteId: string;
  lastName: string;
  firstName: string;
  customerCode: string;
  totalReturn: number;
  metric: MetricData;
}
export interface CampaignCustomersData {
  customers: CampaignCustomer[];
  endRecord: number;
  startRecord: number;
  totalItems: number;
  totalPages: number;
  filter: {
    type: string;
    options: {
      name: string;
      count: number;
    }[];
  }[];
}

export interface CampaignCustomersResponse {
  statusCode: number;
  message: string;
  data: CampaignCustomersData;
}

export interface CampaignCustomersRequest {
  id: string;
  workspaceId: string;
  pageNo: number;
  pageSize: number;
  searchKey?: string;
  status?: string;
  sellerWorkspaceId: string;
}

export interface CampaignProduct {
  total: number;
  startRecord: number;
  endRecord: number;
  products: Product[];
  categoryCodes: {
    categoryName: string;
    categoryCode: string;
    categoryId: string;
  }[];
  divisionSummary: {
    divisionCode: string;
    divisionId: string;
    name: string;
    headDivisionId: string;
    headDivision: {
      id: string;
      code: string;
      name: string;
    };
    isDefault: boolean;
  }[];
  cfaSummary: {
    cfaCode: string;
    cfaId: string;
    supplierName: string;
    isDefault: boolean;
  }[];
  status: string;
  statusCode: number;
}

export interface CampaignProductsResponse {
  statusCode: number;
  message: string;
  data: CampaignProduct;
}
export interface CampaignProductsRequest {
  campaignId: string;
  sellerWorkspaceId: string;
  workspaceId: string;
  searchKey?: string;
  divisionIds?: string[];
  categoryCodes?: string[];
  pageNo?: number;
  pageSize?: number;
}

export interface RemoveProductFromCampaigntResponse {
  message: string;
}
export interface RemoveProductFromCampaignRequest {
  productVariantIds: number[];
  campaignId: string;
  sellerWorkspaceId: string;
}

export interface RemoveCustomerFromCampaigntResponse {
  message: string;
}
export interface RemoveCustomerProductFromCampaignRequest {
  customerIds: string[];
  campaignId: string;
  sellerWorkspaceId: string;
}
