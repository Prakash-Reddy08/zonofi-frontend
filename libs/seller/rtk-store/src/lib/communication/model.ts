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
}

export interface Channel {
  channelName: string;
  workspaceId: string;
  accessType: string;
  channelType: string;
  folderId: null;
  customerId: null;
  id: string;
  createdDate: null;
  updatedDate: null;
  isDefault: null;
  linkedWorkspaceId?: null;
  profilePic?: null;
  updatedBy?: null;
  description?: null;
  ownerId?: null;
  appId?: null;
  channelSubType?: null;
  channelMembers?: ChannelMember[];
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
}
