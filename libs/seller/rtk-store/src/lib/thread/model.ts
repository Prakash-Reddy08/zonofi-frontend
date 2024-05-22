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
export interface ThreadMemberItem {
  id: string;
  firstName: string;
  lastName: string | null;
  contentType: string | null;
  mobile: string;
  city: string | null;
  email: string | null;
  userType: string | null;
  profilePic: string | null;
  subtitle: string | null;
  address: string | null;
  companyName: string;
  customerCompanyName: string;
  spaceName: string;
  customerId: string;
  distributorCode: string;
}
export interface SearchThreadsResponse {
  members: ThreadMemberItem[];
  customerThread?: Thread[];
  threads: Thread[];
}

export interface UpdateThreadStateResponse {
  id: string;
  isActive: boolean;
  customerId: null;
  workspaceId: null;
  folderId: null;
  updatedAt: string;
}
