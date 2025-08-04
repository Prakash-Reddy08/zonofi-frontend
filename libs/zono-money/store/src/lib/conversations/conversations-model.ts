export interface ConversationListRequest {
  sellerWorkspaceId: string;
  limit: number;
  lastMessageAt?: string;
  assigneeId?: string;
  category?: string;
  startDate?: string; // Start date for filtering (ISO string)
  endDate?: string; // End date for filtering (ISO string)
}

export interface ConversationListResponse {
  success: boolean;
  data: ConversationData[];
  message: string;
  pagination: ConversationPagination;
}

export interface ConversationData {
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
}

interface ConversationMetadata {
  assignedTo: ConversationAssignee[];
  tags: unknown[];
}

interface ConversationPagination {
  hasMore: boolean;
  nextCursor: NextCursor;
  total: number;
}

interface NextCursor {
  lastMessageAt: string;
  startKey: string;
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
