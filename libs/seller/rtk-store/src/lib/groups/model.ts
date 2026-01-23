import { ConversationData, ConversationPagination } from '../conversations';

export type CustomerGroupType =
  | 'ROUTE'
  | 'SEGMENT'
  | 'DYNAMIC_SEGMENT'
  | 'CUSTOMER_LIFE_CYCLE';

export enum TransitionRuleType {
  SPECIFIC = 'SPECIFIC', // Current behavior - specific group to group
  ALLOW_ALL_FROM = 'ALLOW_ALL_FROM', // Allow movement from toGroup to all other groups
  PREVENT_ALL_FROM = 'PREVENT_ALL_FROM', // Prevent movement from toGroup to all other groups
}

export type AlgorithmType = 'NEXT_ORDER_DATE' | 'NEXT_ORDER_DATE_FOR_PRODUCT';

export interface CustomerGroupRules {
  id: string;
  createdDate: string;
  updatedDate: string;
  segmentId: string;
  groupId: string;
  metricPeriod: string;
  operator: string;
  metricValue: string;
  sequence: number;
  groupOperator: string;
  metricId: string;
  query: string;
}

export interface CustomerGroupListItem {
  id: string;
  createdDate: string;
  updatedDate: string;
  name: string;
  description: string;
  workspaceId: string;
  customerGroupType: string;
  parentId: null;
  emojiId: string;
  isActive: boolean;
  isExistingChannel?: boolean;
  isAutomatic: boolean;
  isDefaultLifeCycle: boolean;
  customerCount: number;
  segmentLastRefreshedAt: string;
  automationType: 'RULE' | 'ALGO';
  algorithmType?: AlgorithmType;
  customerGroupRules?: CustomerGroupRules[];
}

export interface CustomerGroupItem {
  name: string;
  description: string;
  customerGroupType: CustomerGroupType;
  parentId: string;
  id: string;
  createdDate: string;
  updatedDate: string;
}

export interface FolderItem {
  id: string;
  name: string;
  customerGroupType?: CustomerGroupType;
  customerGroups: CustomerGroupListItem[];
  subFolders: FolderItem[];
}

export interface CustomerGroupMemberItem {
  id: string;
  createdDate: string;
  updatedDate: string;
  name: string;
  description: string;
  workspaceId: string;
  customerGroupType: string;
  parentId: string;
  CustomerGroupMembers: {
    id: string;
    createdDate: string;
    updatedDate: string;
    customerId: string;
    customerGroupId: string;
  }[];
}

export interface GetAllGroupsResponse {
  groupType: CustomerGroupType;
  folders: FolderItem[];
  rootCustomerGroups: CustomerGroupListItem[];
  supportsHierarchy: boolean;
  totalCount: number;
  startRecord: number;
  endRecord: number;
  totalPages: number;
}

export interface GetAllGroupsRequest {
  sellerWorkspaceId: string;
  customerGroupTypes: CustomerGroupType[];
  automationType?: 'RULE' | 'ALGO';
  searchKey?: string;
  pageSize?: number;
  pageNo?: number;
  startDate?: string;
  endDate?: string;
}

export interface CreateGroupsResponse {
  groupType: string;
  supportsHierrarchy: boolean;
  folders: FolderItem[];
  rootCustomerGroups: CustomerGroupListItem[];
}

export interface SegmentRule {
  id?: string;
  metricId?: string;
  metricPeriod?: string;
  operator: string;
  metricValue: string;
  sequence: number;
  valueFrom?: string;
  groupOperator: string;
}
export interface CreateGroupsRequest {
  sellerWorkspaceId: string;
  body: {
    name: string;
    parentId?: string | null;
    description?: string;
    isActive?: boolean;
    emojiId?: string;
    automationType?: 'ALGO' | 'RULE';
    customerGroupType: CustomerGroupType;
    algorithmType?: AlgorithmType;
    isAutomatic?: boolean;
    isDefaultLifeCycle?: boolean;
    customerGroupRules?: SegmentRule[];
  };
}

export type UpdateGroupsResponse = CustomerGroupItem;

export interface UpdateGroupsRequest {
  groupId: string;
  sellerWorkspaceId: string;
  body: {
    id?: string;
    name: string;
    description?: string;
    parentId?: string | null;
    isActive?: boolean;
    automationType?: 'ALGO' | 'RULE';
    algorithmType?: AlgorithmType;
    emojiId?: string;
    customerGroupType: CustomerGroupType;
    isAutomatic?: boolean;
    isDefaultLifeCycle?: boolean;
    customerGroupRules?: SegmentRule[];
  };
}

export interface DeleteGroupsRequest {
  groupId: string;
  sellerWorkspaceId: string;
}

export interface CreateFolderResponse {}

export interface CreateFolderRequest {
  sellerWorkspaceId: string;
  body: {
    name: string;
    parentId: string | null;
    workspaceId: string;
    type: CustomerGroupType;
  };
}

export interface RenameFolderRequest {
  sellerWorkspaceId: string;
  folderId: string;
  body: {
    name: string;
  };
}

export type RenameFolderResponse = CustomerGroupItem;

export interface DeleteFolderRequest {
  sellerWorkspaceId: string;
  folderId: string;
}

export interface DeleteFolderResponse {
  deleted: boolean;
}

export type MoveFolderResponse = CustomerGroupItem;

export interface MoveFolderRequest {
  sellerWorkspaceId: string;
  folderId: string;
  body: {
    parentId: string;
  };
}

export interface GroupCustomer {
  id: string;
  createdDate: string;
  updatedDate: string;
  customerId: string;
  customerGroupId: string;
  customer: {
    id: string;
    createdDate: string;
    updatedDate: string;
    phone: string;
    phone2: null;
    inviteType: string;
    userType: null;
    isActive: boolean;
    isArchive: boolean;
    senderUserId: string;
    invitedUserId: string;
    senderWorkspaceId: string;
    invitedWorkspaceId: null;
    email: string;
    customerCode: null;
    gstin: string;
    status: string;
    inviteDetails: {
      id: string;
      createdDate: string;
      updatedDate: string;
      inviteId: string;
      name: string;
      email: string;
      companyName: string;
      gstin: string;
      businessPAN: string;
      distributorCode: string;

      postalCode: string;
      physicalAddress: {
        address1: string;
      };
      shippingAddress: {
        countryCode: string;
      };
      distributorChannel: string;
      CSTNumber: string;
      telephone: string;
      token: string;
      cityId: string;
      districtId: string;
      cityName: string;
      grossCreditLimit: number;
      creditLimitPeriod: number;
      tags: string;
      fulfillmentLocationCode: string;
      countryId: string;
      stateId: string;
      location: null;
      languageCode: string;
      importSource: string;
    };
  };
}

export interface CustomerGroupMember {
  id: string;
  name: string;
  companyName: string;
  phone: string;
  address: string;
  divisionIds: string[];
  cfaIds: string[];
  customerId: string;
  customerName: string;
  customerFirmName: string;
  distributorCode: string;
  totalOrders: string;
  totalOrderValue: string;
  totalPayments: string;
  totalInvoiceValue: string;
  outstandingAmount: string;
  averageItemsPerOrder: string;
  averageOrderValue: string;
  averageInvoiceValue: string;
  routes: string[];
  segments: string[];
  mobileNumber: string;
  totalPaymentValue: string;
  nextOrderDate: string;
  daysSinceLastOrder: string;
  conversations: CustomerGroupConversations;
}

export interface GetGroupMembersResponse {
  customerGroupMembers: CustomerGroupMember[];
  totalCount: number;
  startRecord: number;
  endRecord: number;
  totalPages: number;
  totalRecords: number;
}

export interface CustomerGroupConversations {
  success: boolean;
  data: ConversationData[];
  pagination: ConversationPagination;
  message: string;
}
export interface GetGroupMembersRequest {
  groupId: string;
  sellerWorkspaceId: string;
  pageNo: number;
  pageSize: number;
  searchKey?: string;
  cfaIds?: string[];
  divisionIds?: string[];
  isConversation?: boolean;
  status?: string;
  tag?: string;
}

export type DeleteGroupMembersResponse = CustomerGroupMemberItem;

export interface DeleteGroupMembersRequest {
  groupId: string;
  sellerWorkspaceId: string;
  body: {
    customerIds: string[];
  };
}

export interface AddGroupMembersRequest {
  sellerWorkspaceId: string;
  groupId: string;
  body: {
    customerIds: string[];
  };
}

export type AddGroupMembersResponse = CustomerGroupMemberItem;

export type MoveGroupsResponse = CustomerGroupMemberItem;

export interface MoveGroupsRequest {
  sellerWorkspaceId: string;
  groupId: string;
  body: {
    parentId: string;
  };
}

export interface GroupMembersFilterResponse {
  cfas: {
    name: string;
    id: string;
    cfaId: string;
  }[];
  divisions: {
    name: string;
    id: string;
    code: string;
  }[];
}

export interface GetGroupByIdResponse {
  name: string;
  description: string;
  id: string;
  customerGroupType: string;
  parentId: null;
  sellerWorkspaceId: string;
  emojiId: string;
  isActive: boolean;
  isAutomatic: boolean;
  automationType: 'ALGO' | 'RULE';
  algorithmType?: AlgorithmType;
  isDefaultLifeCycle: boolean;
  customerGroupRules: CustomerGroupRules[];
}
export interface GetGroupByIdRequest {
  sellerWorkspaceId: string;
  groupId: string;
}

export interface GetGroupTransitionsResponse {
  id: string;
  customerGroup: string;
  emojiId: string;
  toGroups: {
    id: string;
    customerGroup: string;
    emojiId: string;
  }[];
  ruleType: TransitionRuleType;
  transitionName: string;
}

export interface GetGroupTransitionsRequest {
  sellerWorkspaceId: string;
  customerGroupId?: string;
}

export interface UpdateGroupTransitionsResponse {
  id: string;
  customerGroup: string;
  emojiId: string;
  toGroups: {
    id: string;
    customerGroup: string;
    emojiId: string;
  }[];
}
export interface UpdateGroupTransitionsRequest {
  sellerWorkspaceId: string;
  transitionId: string;
  body: {
    toGroupIds: string[];
    ruleType: TransitionRuleType;
  };
}

export interface MoveGroupMembersResponse {
  customerGroup: {
    customerGroup: {
      id: string;
      createdDate: string;
      updatedDate: string;
      name: string;
      description: string;
      workspaceId: string;
      customerGroupType: string;
      parentId: string;
      emojiId: string;
      isActive: boolean;
      isAutomatic: boolean;
      isDefaultLifeCycle: boolean;
      customerGroupMembers: CustomerGroupMember[];
    };
    errorCustomers: any[];
  };
}
export interface MoveGroupMembersRequest {
  sellerWorkspaceId: string;
  body: {
    fromGroupId: string;
    toGroupId: string;
    customerIds: string[];
  };
}

export interface GetAlgorithmTypesRequest {
  sellerWorkspaceId: string;
}
