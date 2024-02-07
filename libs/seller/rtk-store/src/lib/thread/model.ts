export interface CreateIssueThread {
  sellerWorkspaceId: string;
  messageId: string;
  description?: string;
  message?: string;
  customerInviteIds?: string[];
  channelId: string;
}

export interface Thread {
  channelType: string;
  channelSubType: string;
  channelName: string;
  messageId: string;
  workspaceId: string;
  customerId: null;
  folderId?: string;
  id: string;
  createdAt: string;
  updatedAt: string;
  isDefault: boolean;
  channelMembers: ThreadMember[];
}

export interface ThreadMember {
  addedBy: string;
  channelId: string;
  userId: string;
  teamMemberId?: string;
  id: string;
  createdAt: string;
  updatedAt: string;
  addedDate: string;
  isArchive: boolean;
  isRemoved: boolean;
  hasLeft: boolean;
  isEmailNotificationEnabled: boolean;
  isSmsNotificationEnabled: boolean;
  isAppNotificationEnabled: boolean;
  isWebNotificationEnabled: boolean;
  customerId?: string;
}
