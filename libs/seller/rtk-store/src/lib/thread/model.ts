export interface CreateIssueThread {
  sellerWorkspaceId: string;
  messageId: string;
  description?: string;
  message?: string;
  customerInviteIds?: string[];
  teamMemberIds?: string[];
  channelId?: string;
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
  channelId?: string;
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

export interface SearchThreadsResponse {
  members: ThreadMemberItem[];
  customerThread?: Thread[];
  threads: Thread[];
}
export interface ThreadItem {
  createdAt: string;
  channelName: string;
  channelSubType: string;
  channelMembers: ChannelMember[];
}
export interface CustomerThreadItem {
  createdAt: string;
  channelName: string;
  channelSubType: string | null;
  channelMembers: ChannelMember[];
}
export interface ThreadMemberItem {
  customerId?: string;
  mobile?: string;
  firstName?: string;
  lastName?: string;
  spaceName?: string;
  distributorCode?: string;
  email?: string;
  companyName: string;
  customerCompanyName?: string;
  teamMemberId?: string;
  id?: string;
}


export interface ChannelMember {
  id: string;
  userId: string;
}

export interface UpdateThreadStateResponse {
  id: string;
  isActive: boolean;
  customerId: null;
  workspaceId: null;
  folderId: null;
  updatedAt: string;
}
