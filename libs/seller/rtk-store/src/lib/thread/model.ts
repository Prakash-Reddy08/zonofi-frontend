export interface CreateIssueThread {
  sellerWorkspaceId: string;
  messageId: string;
  description?: string;
  message?: string;
}

export interface Thread {
  channelType: string;
  channelSubType: string;
  description: string;
  messageId: string;
  workspaceId: string;
  customerId: null;
  folderId: null;
  id: string;
  createdAt: string;
  updatedAt: string;
  isDefault: boolean;
}
