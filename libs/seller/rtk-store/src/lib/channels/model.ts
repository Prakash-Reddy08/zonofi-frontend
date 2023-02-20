import { User } from '../../lib';

export interface Channel {
  accessType?: string;
  id: string;
  appChannelIds?: null;
  channelName: string;
  createdDate: string;
  description: string;
  isDefault?: boolean;
  latestMessageId?: string;
  latestMessageTime?: number;
  linkedWorkspaceId: string;
  ownerId?: string;
  unreadMessageCount: number;
  updatedBy?: null | string;
  updatedDate?: string;
  workspaceId?: string;
  customerGroupId?: string;
  parentChannelId?: null | string;
  appId?: string;
  channelType?: string;
  avatar?: avatar;
  profilePic?: string;
  contentType?: string;
  groupsId?: string;
  channelSubType?: string;
  members?: members[];
  latestSentMessageTime?: number;
  membersCount?: membersCount;
}

interface membersCount {
  count: number;
}

interface avatar {
  channelID: string;
  mediaID: string;
  mimeType: string;
  contentUrl: string;
  contentType: string;
  isLoading: boolean;
  localPath: string;
  storageStatus: string;
  messageID: string;
}

interface members {
  id: string;
  role: string;
  user: User;
  subscriptionDate?: string;
  unSubscriptionDate?: string;
  isRemoved?: boolean;
  hasLeft?: boolean;
}

export interface CreateCustomerChannel {
  channelName: string;
  workspaceId: string;
  customerGroupId: string;
  description: string;
}

export interface CreateChannel {
  channelName: string;
  workspaceId: string;
  accessType: string;
  description: string;
}

export interface CreateChannelResponse {
  id: string;
  channelName: string;
  accessType: string;
  createdDate: string;
  updatedDate: string;
  workspaceId: string;
  description: string;
  ownerId: string;
  isDefault: boolean;
  channelType: string;
}

export interface EditChannel {
  channelName: string;
  description: string;
  channelId: string;
}

export interface AdminRequest {
  userRole: string;
  channelId: string;
  userId: string;
}

export interface AddChannelMembers {
  channelId: string;
  channelMembers: ChannelMember[];
}
export interface AddChannelMembersResponse {
  channelId: string;
  members: Member[];
  membersCount: MembersCount;
}

export interface Member {
  user: User;
  role: string;
  id: string;
}

export interface MembersCount {
  count: number;
}

export interface ChannelMember {
  addedUser: string;
  role: string;
}

export interface ChangeAccessTypeResponse {
  channelId: string;
  members: Member[];
  membersCount: MembersCount;
}

export interface Member {
  user: User;
  role: string;
  id: string;
}
export interface MembersCount {
  count: number;
}

export interface PublishMessageToChannelHierarchyRequest {
  channelId: string;
  channelType: string;
  message: any;
}

export interface DeleteChannelRequest {
  workspaceId: string;
  channelId: string;
  channelType: string;
}

export interface DeleteChannelResponse {
  channelId: string;
  channelName: string;
  channelType: string;
}

export interface PubnubPayloadHistory {
  channels: any;
  count: number;
  start?: string;
  end?: string;
}
