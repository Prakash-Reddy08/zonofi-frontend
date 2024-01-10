export interface AddChannelMemberRequest {
  userId: string;
  workspaceId: string;
  channelId: string;
  customerIds: string[];
  memberIds: string[];
}

export interface CreateChannelRequest {
  channelName: string;
  workspaceId: string;
  inviteId: string;
  emojiIconId?: string;
  folderId?: string;
}

export interface Channel {
  id: string;
  createdAt: string;
  updatedAt: string;
  channelName: string;
  linkedWorkspaceId: null;
  accessType: string;
  profilePic: null;
  updatedBy: null;
  workspaceId: string;
  description: null;
  ownerId: null;
  appId: string;
  type: string;
  customerId: null;
  folderId: null;
}

export interface ChannelMember {
  id: string;
  createdDate: null;
  updatedDate: null;
  role: string;
  addedBy: string;
  customerId: null;
  teamMemberId: string;
  addedDate: null;
  subscriptionDate: null;
  unSubscriptionDate: null;
  channelId: string;
  isArchive: null;
  isRemoved: null;
  hasLeft: null;
  isEmailNotificationEnabled: boolean;
  isSmsNotificationEnabled: boolean;
  isAppNotificationEnabled: boolean;
  isWebNotificationEnabled: boolean;
}

export interface ChannelListRequest {
  workspaceId: string;
  inviteId: string;
  principalWorkspaceId?: string;
}

export interface ChannelListResponse {
  folders: any[];
  rootChannels: Channel[];
}

export interface EditMessage {
  text: string;
  channel: string;
  timetoken: string | number;
}
