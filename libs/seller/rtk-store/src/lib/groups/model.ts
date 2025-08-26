export type CustomerGroupType =
  | 'ROUTE'
  | 'SEGMENT'
  | 'DYNAMIC_SEGMENT'
  | 'CUSTOMER_LIFE_CYCLE';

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
  isAutomatic: boolean;
  isDefaultLifeCycle: boolean;
  customerCount: number;
  segmentLastRefreshedAt: string;
}

interface CustomerGroupItem {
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
  customerGroups: CustomerGroupListItem[];
  subFolders: FolderItem[];
}

interface CustomerGroupMemberItem {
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
  searchKey?: string;
  pageSize?: number;
  pageNo?: number;
  startDate?: string;
  endDate?: string;
}

export interface CreateGroupsResponse {
  name: string;
  description: string;
  customerGroupType: CustomerGroupType;
  parentId: string;
  id: string;
  createdDate: string;
  updatedDate: string;
}

export interface SegmentRule {
  metricId: string;
  metricPeriod: string;
  operator: string;
  metricValue: string;
  sequence: number;
  groupOperator: string;
}

export interface CreateGroupsRequest {
  sellerWorkspaceId: string;
  body: {
    name: string;
    parentId: string;
    isActive?: boolean;
    emojiId?: string;
    customerGroupType: CustomerGroupType;
    isAutomatic?: boolean;
    isDefaultLifeCycle?: boolean;
    segmentRules?: SegmentRule;
  };
}

export interface UpdateGroupsResponse extends CustomerGroupItem {}

export interface UpdateGroupsRequest {
  groupId: string;
  sellerWorkspaceId: string;
  body: {
    name: string;
    parentId?: string | null;
    isActive?: boolean;
    emojiId?: string;
    customerGroupType: CustomerGroupType;
    isAutomatic?: boolean;
    isDefaultLifeCycle?: boolean;
    segmentRules?: {
      metricId: string;
      metricPeriod: string;
      operator: string;
      metricValue: string;
      sequence: number;
      groupOperator: string;
    };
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

export interface RenameFolderResponse extends CustomerGroupItem {}

export interface DeleteFolderRequest {
  sellerWorkspaceId: string;
  folderId: string;
}

export interface DeleteFolderResponse {
  deleted: boolean;
}

export interface MoveFolderResponse extends CustomerGroupItem {}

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

export interface GetGroupMembersResponse {
  customerGroupMembers: CustomerGroupMember[];
  totalCount: number;
  startRecord: number;
  endRecord: number;
  totalPages: number;
}

export interface CustomerGroupMember {
  id: string;
  name: string;
  companyName: string;
  phone: string;
  address: string;
  customerId: string;
  divisionIds: string[];
  cfaIds: string[];
}
export interface GetGroupMembersRequest {
  groupId: string;
  sellerWorkspaceId: string;
  pageNo: number;
  pageSize: number;
  searchKey?: string;
  cfaIds?: string[];
  divisionIds?: string[];
}

export interface DeleteGroupMembersResponse extends CustomerGroupMemberItem {}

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

export interface AddGroupMembersResponse extends CustomerGroupMemberItem {}

export interface MoveGroupsResponse extends CustomerGroupMemberItem {}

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
