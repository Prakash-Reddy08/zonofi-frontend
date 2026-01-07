import { User } from '../auth/model';

export interface Workspace {
  id: string;
  spaceName: string;
  location: number[];
  balance?: number;
  address?: Address;
  userId: string;
  createdDate: string;
  updatedDate: string;
  updatedBy: string;
  profilePic: string;
  timeZone: string;
  defaultCurrencyCode: string;
  gstValidityEndDate?: string;
  isoLanguageCode: string;
  isoCountryCode: string;
  businessDetails?: WorkSpaceBusinessDetails;
  industry?: string;
  workspaceMembers: WorkspaceMember[];
  client: Client[];
  principal: Principal[];
  role: string;
  isBuyer: boolean | null;
  isSelfService: boolean;
  isSellerTeamOwner: boolean;
  isSeller: boolean | null;
  isInZonoMoney?: boolean;
  isPaymentInvoicesAvailable?: boolean;
  code: string;
  user?: User;
  hostedPaymentPageUrl?: string;
  teamOwnerInviteId?: string;
  isActivePlan?: boolean;
  whatsappConfigs?: any[];
}

export interface Address {
  address1?: string;
  address2?: string;
  neighborhood?: string;
  suburb?: string;
  city?: string;
  state_district?: string;
  state?: string;
  country?: string;
  postcode?: string;
  formatted?: string;
}

export interface WorkSpaceBusinessDetails {
  id: string;
  companyName: string;
  companyEmail: string;
  gstin: string;
  businessPAN: string;
  mobile: string;
  physicalAddress: PhysicalAddress;
  gstPortalUserName: string;
  legalName: string;
  workspaceId: string;
  companyRefCode: string;
  createdDate: string;
  updatedDate: string;
  isSandBox: boolean;
  isAutoInvoiceComm: boolean;
  communicationHierarchy: string;
  routeHierarchy: string;
  spaceName?: string;
}

export interface PhysicalAddress {
  apartment: string;
  neighborhood: string;
  suburb: string;
  city: string;
  state: string;
  country: string;
  postcode: string;
  formatted?: string;
  address1?: string;
  address2?: string;
  pinCode?: string;
}

export interface WorkspaceMember {
  id: string;
  userId: string;
  userRole: string;
  createdDate: string;
  updatedDate: string;
  workspaceId: string;
}

export interface WorkspaceChannel {
  id: string;
  channelName: string;
  linkedWorkspaceId: string;
  accessType: string;
  profilePic: string;
  contentType?: string;
  createdDate?: string;
  updatedDate: string;
  updatedBy: string;
  workspaceId: string;
  description: string;
  ownerId?: string;
  isDefault: boolean;
  customerGroupId: string;
  groupsId: string;
  appId: string;
  parentChannelId: string;
  channelType: string;
  channelSubType: string;
}

export interface Client {
  id: string;
  principalWorkspaceId: string;
  clientWorkspaceId: string;
  spaceName: string;
  profilePic: string;
  createdDate: string;
  updatedDate: string;
  channels: string[];
}

export interface Principal {
  id: string;
  principalWorkspaceId: string;
  clientWorkspaceId: string;
  spaceName: string;
  profilePic: string;
  address: string;
  createdDate: string;
  updatedDate: string;
  inviteId: string;
  dlNumber: string;
  dlExpiry: string;
  customerCode?: string;
  teamMember?: {
    name: string;
    mobile: string;
    profilePic: string;
  };
}

export interface Channel2 {
  id: string;
  channelName: string;
  linkedWorkspaceId: string;
  accessType: string;
  profilePic: string;
  contentType: string;
  createdDate: string;
  updatedDate?: string;
  updatedBy: string;
  workspaceId: string;
  description?: string;
  ownerId?: string;
  isDefault: boolean;
  customerGroupId?: string;
  groupsId: string;
  appId?: string;
  parentChannelId?: string;
  channelType: string;
  channelSubType: string;
  membersCount: number;
}

export interface WorkspacePostRequest {
  isoCountryCode?: string;
  defaultCurrencyCode?: string;
  timeZone?: string;
  address?: Address;
  companyName: string;
  location?: string[];
  gstin?: string;
  spaceName: string;
  companyEmail?: string;
  principal?: string[];
}

export interface DocumentRequest {
  workspaceId: string;
  documentType: string;
  entityId?: string;
  mimeType?: string;
  subType?: string;
  sequenceNo?: string | number;
  defaultQr?: string;
  teamMemberId?: string;
  userName?: string;
}

export interface DocumentResponse {
  url: string;
  sequenceNo: string;
  subType: string;
}

export interface CreatePrincipalWorkspaceRequest {
  firstName: string;
  lastName?: string;
  mobile: string;
  email: string;
  workspaceDetails: WorkspacePostRequest;
}

export interface CreatePrincipalWorkspaceDetails extends WorkspacePostRequest {
  code: string;
  isSeller: boolean;
}

export interface SignedUrlResponse {
  filename: string;
  file: string;
  type: string;
  defaultQr: string;
  userName: string;
  userType: string;
  id?: string;
  selected?: string;
}

export interface SignedUrlRequest {
  id: string;
  destination: string;
  path: string;
  customerId?: string;
}

export interface CreatePrincipalWorkspaceResponse {
  id: string;
  spaceName: string;
  code: string;
  location: number[];
  userId: string;
  createdDate: string;
  updatedDate: string;
  timeZone: string;
  isBuyer: boolean;
  isSeller: boolean;
  defaultCurrencyCode: string;
  isoCountryCode: string;
  businessDetails: PrincipalBusinessDetails;
  channels: PrincipalChannel[];
  mobile: string;
  statusCode: number;
  responseStatus: string;
}

export interface PrincipalBusinessDetails {
  id: string;
  companyName: string;
  companyEmail: string;
  gstin: string;
  legalName: string;
  workspaceId: string;
  createdDate: string;
  updatedDate: string;
  isSandBox: boolean;
  isAutoInvoiceComm: boolean;
}

export interface PrincipalChannel {
  id: string;
  channelName: string;
  accessType: string;
  createdDate: string;
  updatedDate: string;
  updatedBy: string;
  workspaceId: string;
  isDefault: boolean;
  channelType: string;
}

export interface BillingAndPlanDetailsRequest {
  sellerWorkspaceId: string;
}

export interface BillingAndPlanDetailsResponse {
  planAndSubscriptionDetails: PlanAndSubscriptionDetails;
  accountBalance: AccountBalance;
  messageConsumption: MessageConsumption;
  orderConsumption: OrderConsumption;
}
export interface PlanAndSubscriptionDetails {
  id: string;
  createdDate: string;
  updatedDate: string;
  workspaceId: string;
  customerId: string;
  planId: string;
  name: string;
  email: string;
  subscriptionStatus: string;
  subscription: Subscription;
  addons: BillingPlanAddon[];
  perOrderPrice: string;
}

export interface Subscription {
  status: string;
  interval: number;
  activatedAt: string;
  description: string;
  currencyCode: string;
  interval_unit: string;
  nextBillingAt: string;
  subscriptionId: string;
  subscriptionName: string;
  currentTermEndsAt: string;
  currentTermStartsAt: string;
  amount?: string;
}

export interface BillingPlanAddon {
  name: string;
  price: number;
  addonId: string;
  addonCode: string;
}

export interface AccountBalance {
  createdDate: string;
  updatedDate: string;
  workspaceId: string;
  balance: number;
  version: number;
}

export interface MessageConsumption {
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

export interface OrderConsumption {
  sellerWorkspaceId: string;
  amountSpent: string;
  totalOrderCount: string;
}

export interface DataFlushRequest {
  body?: {
    workspaceId?: string;
    type?: DataFlushEnum;
    inviteIds?: string[];
    productVariantIds?: string[];
  };
  params?: {
    sellerWorkspaceId?: string;
    type?: string;
    startDate?: string;
    endDate?: string;
  };
}

export interface DataFlushResponse {}

export enum DataFlushEnum {
  TRANSACTIONS = 'TRANSACTIONS',
  CUSTOMERS = 'CUSTOMERS',
  PRODUCTS = 'PRODUCTS',
  TRAILCUSTOMERS = 'TRAILCUSTOMERS',
  ALLCUSTOMERS = 'ALLCUSTOMERS',
  ALLPRODUCTS = 'ALLPRODUCTS',
  TRAILPRODUCTS = 'TRAILPRODUCTS',
  ALLDATA = 'ALLDATA',
  CHANNELDATA = 'CHANNELDATA',
}

export enum DeleteStatusEnum {
  INDIVIDUALPRODUCT = 'INDIVIDUALPRODUCT',
  INDIVIDUALCUSTOMER = 'INDIVIDUALCUSTOMER',
  PREVIEWCUSTOMER = 'PREVIEWCUSTOMER',
  PREVIEWPRODUCT = 'PREVIEWPRODUCT',
}

export interface FlushChannelDataRequest {
  params: {
    sellerWorkspaceId: string;
  };
  body: {
    sellerWorkspaceId: string;
    workspaceId: string;
    startTime: string;
    endTime: string;
  };
}

export interface FlushChannelDataResponse {}

export interface OrgsDocumentRequest {
  sellerWorkspaceId: string;
  body: {
    documentType: string;
    mimeType: string;
    entityId: string;
  };
}

export interface GetOrgsDocumentRequest {
  params: {
    sellerWorkspaceId: string;
  };
  body: {
    request: {
      action: string;
      suffix: string;
      subType?: string;
      documentType: string;
      type: string;
    }[];
  };
}
export interface GetOrgsDocumentResponse {
  data: {
    fileName: string;
    action: string;
    presignedUrl: string;
    message: string;
  }[];
}
export interface ChatWidgetSettings {
  branding: {
    primaryColor: string;
    homeScreenLogo?: string;
    launcherLogo?: string;
    headerBackground: string;
  };
  launchMessage: {
    enabled: boolean;
    content: string;
  };
  launcher: {
    position: string;
    sideSpacing: number;
    bottomSpacing: number;
  };
  welcomeMessage?: string;
}

export interface UpdateChatWidgetSettingsRequest {
  params: {
    sellerWorkspaceId: string;
  };
  body: ChatWidgetSettings;
}

export interface UpdateChatWidgetSettingsResponse {}
