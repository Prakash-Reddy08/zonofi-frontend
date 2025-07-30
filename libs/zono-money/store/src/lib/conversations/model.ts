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
  tags: any[];
}
