export interface ConversationListRequest {
  sellerWorkspaceId: string;
}

export interface ConversationListResponse {
  success: boolean;
  data: ConversationData[];
  message: string;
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

export enum ConversationStatusGroup {
  OPEN = 'open',
  INPROGRESS = 'inprogress',
  CLOSED = 'closed',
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
