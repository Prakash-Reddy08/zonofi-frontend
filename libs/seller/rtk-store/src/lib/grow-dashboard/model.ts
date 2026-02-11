import {
  ConversationListResponse,
  ConversationMetadata,
} from '../conversations';

export interface CustomerFunnelResponse {
  success: boolean;
  data: {
    funnels: {
      id: string;
      name: string;
      type: string;
      sequence: number;
      has_groups: boolean;
      group_count: number;
    }[];
  };
}
export interface CustomerFunnelRequest {
  sellerWorkspaceId: string;
}

export interface CustomerFunnelGroupsResponse {
  success: boolean;
  data: {
    funnel: {
      id: string;
      name: string;
      type: string;
      sequence: number;
      has_groups: boolean;
    };
    groups: CustomerFunnelGroups[];
    total_stats: {
      total_customers: number;
      total_conversations: number;
      open_conversations: number;
      closed_conversations: number;
    };
    available_filters: {
      statuses: {
        status: string;
        count: number;
      }[];
      tags: {
        name: string;
        count: number;
      }[];
      team_members: {
        id: string;
        name: string;
        count: number;
      }[];
    };
  };
}

export interface CustomerFunnelGroups {
  id: string;
  name: string;
  sequence: number;
  color: string;
  icon: string;
  group_type: 'automatic' | 'manual';
  stats: {
    total_customers: number;
    total_conversations: number;
    open_conversations: number;
    closed_conversations: number;
  };
  description?: string;
  customer_group_rules: {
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
    metricName?: string;
  }[];
}
export interface CustomerFunnelGroupsRequest {
  sellerWorkspaceId: string;
  params: {
    funnel_id: string;
    sellerWorkspaceId: string;
  };
}
export interface UpdateCustomerFunnelGroupRequest {
  body: {
    action: string;
    data:
      | {
          funnelId?: string;
          groups?: {
            groupId: string;
            sequence: number;
          }[];
          groupIds?: string[];
          groupId?: string;
          fromFunnelId?: string;
          toFunnelId?: string;
          name?: string;
        }
      | { funnelId: string; sequence: number }[];
  };
  params: {
    sellerWorkspaceId: string;
  };
}
export interface UpdateCustomerFunnelGroupResponse {
  success: boolean;
  message: string;
  data: {
    funnelId: string;
    updatedAt: string;
  };
}

export interface FunnelGroupCustomerConversationsResponse {
  success: boolean;
  data: {
    context: {
      funnel: {
        id: string;
        name: string;
        type: string;
        has_groups: boolean;
      };
      group: {
        id: string;
        name: string;
      };
    };
    customers: FunnelGroupCustomers[];
    pagination: {
      page: number;
      limit: number;
      total_items: number;
      total_pages: number;
      has_next: boolean;
      has_prev: boolean;
    };
    filters_applied: {
      status: string;
      tags: Array<string>;
      team_member_ids: Array<string>;
      assigned_to: string;
    };
    available_filters: {
      statuses: Array<{
        value: string;
        count: number;
      }>;
      tags: Array<{
        name: string;
        count: number;
      }>;
      team_members: Array<{
        id: string;
        name: string;
        count: number;
      }>;
    };
  };
}
export interface FunnelGroupCustomers {
  id: string;
  name: string;
  status: string;
  tags: Array<string>;
  assigned_team_members: Array<string>;
  conversations: FunnelGroupConversations[];
  stats: {
    total_conversations: number;
    open_conversations: number;
    closed_conversations: number;
  };
  created_at: string;
  updated_at: string;
}
export interface FunnelGroupConversations {
  id: string;
  status: string;
  priority: string;
  assigned_team_member: string;
  team_member_name: string;
  tags: Array<string>;
  gist: string;
  notes: string;
  last_activity: string;
  created_at: string;
  updated_at: string;
}

export interface FunnelGroupCustomerConversationsRequest {
  sellerWorkspaceId: string;
  params: {
    groupId: string;
    status?: string;
    tags?: string;
    team_member_ids?: string;
    assigned_to?: string;
    page?: number;
    limit?: number;
    sort_by?: string;
    sort_order?: string;
  };
}
export interface MoveCustomerToDifferentGroupResponse {}
export interface MoveCustomerToDifferentGroupRequest {
  params: {
    sellerWorkspaceId: string;
  };
  body: {
    fromGroupId: string;
    toGroupId: string;
    customerIds: string[];
  };
}

export interface GetAvailableGroupsResponse {
  success: boolean;
  data: {
    id: string;
    name: string;
    customerGroupType: string;
    emojiId: string;
    isAutomatic: boolean;
    customerCount: number;
  }[];
}
export interface GetAvailableGroupsRequest {
  funnelId: string;
  params: {
    sellerWorkspaceId: string;
  };
}

export interface InitalizeFunnelsRequest {
  params: {
    sellerWorkspaceId: string;
  };
}

export interface GetFunnelGroupMembersRequest {
  groupId: string;
  params: {
    sellerWorkspaceId: string;
    pageNo: number;
    pageSize: number;
  };
  body: {
    pageNo: number;
    pageSize: number;
    tag: string[];
    teamMemberIds?: string[];
    status: string[];
    customerId?: string;
    conversationPageNo?: number;
    conversationPageSize?: number;
    searchAfterTimestamp?: string;
    lastChannelId?: string;
    searchKey?: string;
  };
}

export interface FunnelGroupMembersConversations {
  success: boolean;
  data: FunnelGroupMembersConversationData[];
  message: string;
  pagination: FunnelGroupMemberConversationPagination;
}

export interface FunnelGroupMemberConversationPagination {
  conversationStartRecord: number;
  conversationEndRecord: number;
  conversationTotalPages: number;
  conversationTotalRecords: number;
}
export interface FunnelGroupMembersConversationData {
  customerPhone?: string;
  customerName?: string;
  metadata: ConversationMetadata;
  lastMessageAt: string;
  status: string;
  isAssigned: boolean;
  createdAt: string;
  lastMessage: string | null;
  conversationId: string;
  workspaceId: string;
  customerId: string;
  summary?: string;
}
export interface FunnelCustomerGroupMembers {
  id: string;
  customerId: string;
  workspaceId: string;
  latestMessageTimeToken: string;
  _id: string;
  _score: any;
  name: string;
  companyName: string;
  phone: string;
  mobile: string;
  address: string;
  distributorCode: any;
  email: string;
  customerCode: string;
  gstin: string;
  languageCode: string;
  inviteStatus: string;
  isActive: number;
  isArchive: number;
  divisionIds: Array<string>;
  cfaIds: Array<string>;
  conversations: FunnelGroupMembersConversations;
}
export interface GetFunnelGroupMembersResponse {
  customerGroupMembers: FunnelCustomerGroupMembers[];
  totalCount: number;
  startRecord: number;
  endRecord: number;
  totalPages: number;
  totalRecords: number;
}

export interface UpdateNewFunnelResponse {
  success: boolean;
  data: {
    id: string;
    name: string;
    description: string;
    sequence: number;
    icon: string;
    workspaceId: string;
    createdAt: string;
    updatedAt: string;
    type: string;
    hasGroups: boolean;
  };
}
export interface UpdateNewFunnelRequest {
  params: {
    sellerWorkspaceId: string;
  };
  body: {
    id?: string;
    name: string;
    description?: string;
    sequence?: number;
    type?: string;
  };
}

export interface DeleteFunnelRequest {
  params: {
    sellerWorkspaceId: string;
  };
  funnelId: string;
}

export enum LeadType {
  RELEVANT = 'RELEVANT',
  IRRELEVANT = 'IRRELEVANT',
}
export interface GetMetaConversationalDetailsRequest {
  params: {
    sellerWorkspaceId: string;
  };
}
export interface GetMetaConversationalDetailsResponse {
  workspaceId: string;
  datasetId: string;
  provider: string;
  isActive: boolean;
  groupIds: {
    qualified: Array<string>;
    unqualified: Array<string>;
  };
}

export interface UpdateMetaConversationalDetailsRequest {
  params: {
    sellerWorkspaceId: string;
  };
  body: {
    datasetId: string;
    provider: string;
    groupIds: {
      qualified: Array<string>;
      unqualified: Array<string>;
    };
    isActive: boolean;
  };
}

export interface QueryType {
  createdAt: string;
  workspaceId: string;
  queryType: string;
  description: string;
  icon: string;
  color: string;
  updatedAt: string;
  conversationThreads: {
    data: ConversationType[];
    pagination: {
      hasMore: boolean;
      nextCursor: string;
      total: number;
    };
  };
}

export interface GetQueryTypesRequest {
  params: {
    sellerWorkspaceId: string;
    startTime: string;
    endTime: string;
  };
}

export interface GetQueryTypesResponse {
  data: QueryType[];
  pagination: {
    hasMore: boolean;
    nextCursor: string;
    total: number;
  };
}

export interface ConversationType {
  startMessageTimetoken: string;
  title: string;
  conversationId: string;
  endTime: string;
  participantNames: string[];
  endMessageTimetoken: string;
  startTime: string;
  classificationType: string;
  customerIds: string[];
  messageCount: number;
  createdAt: string;
  channelId: string;
  channelName: string;
  participantIds: string[];
  customerId: string;
  windowId: string;
  workspaceId: string;
}

export interface GetConversationTypesRequest {
  params: {
    sellerWorkspaceId: string;
    startTime: string;
    endTime: string;
    queryType: string;
    limit?: number;
    lastEvalautedConversationThreadId?: string;
    lastEvaluatedStartMessageTimetoken?: string;
  };
}

export interface GetConversationTypesResponse {
  data: ConversationType[];
  pagination: {
    hasMore: boolean;
    nextCursor: string;
    total: number;
  };
}
