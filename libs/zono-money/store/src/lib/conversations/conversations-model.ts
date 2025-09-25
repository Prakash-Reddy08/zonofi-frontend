import { MessagePayload } from '@zonofi/common/schema/message/inferface';
export interface ConversationListRequest {
  sellerWorkspaceId: string;
  limit: number;
  lastMessageAt?: string;
  assigneeId?: string;
  category?: string;
  startDate?: string; // Start date for filtering (ISO string)
  endDate?: string; // End date for filtering (ISO string)
  assignedToMe?: boolean;
  conversationId?: string;
  startKey?: StartKeyCursor;
}

export interface ConversationListResponse {
  success: boolean;
  data: ConversationData[];
  message: string;
  pagination: ConversationPagination;
}

export interface ConversationData {
  customerPhone?: string;
  customerName?: string;
  metadata: ConversationMetadata;
  lastMessageAt: string;
  status: string;
  isAssigned: boolean;
  createdAt: string;
  lastMessage: null | string;
  conversationId: string;
  workspaceId: string;
  customerId: string;
  summary?: string;
}

interface ConversationMetadata {
  assignedTo: ConversationAssignee[];
  tags: string[];
  customerType?: 'new' | 'new_lead';
}

interface ConversationPagination {
  hasMore: boolean;
  nextCursor: NextCursor;
  total: number;
}

interface NextCursor {
  lastMessageAt: string;
  startKey: StartKeyCursor;
}

export interface StartKeyCursor {
  createdAt: string;
  workspaceId: string;
  customerId: string;
  lastMessageAt: string;
}

export interface UpdateConversationStatusRequest {
  sellerWorkspaceId: string;
  conversationId: string;
  status: string;
}

export interface UpdateConversationAssigneeRequest {
  sellerWorkspaceId: string;
  conversationId: string;
  teamMemberId: string;
}

export interface ConversationAssignee {
  teamMemberName: string;
  teamMemberId: string;
}

export interface UpdateConversationResponse {
  data: ConversationData;
  message: string;
  success: boolean;
}

export interface ConversationStatusResponse {
  statuses: Status[];
  workspaceId: string;
  totalCount: number;
}

export enum ConversationStatusGroup {
  OPEN = 'Open',
  INPROGRESS = 'InProgress',
  CLOSED = 'Close',
}

interface Status {
  status: string;
  category: ConversationStatusGroup;
}

export interface ConversationMessagesRequest {
  conversationId: string;
  sellerWorkspaceId: string;
}

export interface ConversationMessagesResponse {
  success: boolean;
  data: ConversationMessage[];
  message: string;
}

export enum MsgError {
  REENGAGEMENT_ERROR = 'REENGAGEMENT_ERROR',
}

export interface MsgStats {
  REENGAGEMENT_ERROR: {
    dateTime: string;
    description: string;
  };
  error: {
    dateTime: string;
    type: MsgError;
    description: 'Re-engagement message';
  };
}

export interface ConversationMessage {
  entityType: string;
  stats: MsgStats;
  workspace_entityType_entityId: string;
  created_at: string;
  attemptId: string;
  entityId: string;
  pubnubMessage: MessagePayload;
  message: any;
  conversationId: string;
  workspaceId: string;
  sid: string;
  entityType_entityId: string;
  update_at: string;
  channelId: string;
  timetoken: string;
  workspace_entityType: string;
  customerId: string;
}

export interface MessageMediaRequest {
  fileName: string;
  type: string;
  method: 'GET' | 'PUT' | 'get';
  channelId?: string;
  messageId?: string;
  contentType: string;
  userId?: string;
}

export interface PublishMessagePayload {
  sellerWorkspaceId: string;
  conversationId?: string;
  channelId?: string;
  inviteIds?: string[];
  message: MessagePayload;
  isInternalNote?: boolean;
}

export interface WaConfigData {
  id: string;
  createdDate: string;
  updatedDate: string;
  workspaceId: string;
  wabaId: string;
  whatsappPhoneNoId: null;
  whatsappPhoneNo: string;
  namespaceId: null;
  metaBusinessToken: null;
  provider: string;
  sid: null;
  qualityRating: string;
  messageLimit: number;
  isDefault: boolean;
  isShared: boolean;
  isDeleted: boolean;
  deletedAt: null;
  status: string;
  displayName: string;
  authCode: null;
  profilePic: null;
  projectId: string;
  isCoexistence: boolean;
  branch: string;
  tag: string;
  esLinkID: string;
  info: {
    step: string;
    message: string;
  };
  isCatalogueSyncEnable: boolean;
}

export interface UpdateConversationTagsRequest {
  tags: string[];
  workspaceId: string;
  conversationId: string;
}

export interface UpdateConversationTagsResponse {
  tags: string[];
  conversationId: string;
  totalCount: number;
}
