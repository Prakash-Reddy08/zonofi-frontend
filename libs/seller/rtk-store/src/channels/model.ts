export interface Channel {
  accessType: string;
  id: string;
  appChannelIds?: null;
  channelName: string;
  createdDate: string;
  description: string;
  isDefault: boolean;
  latestMessageId?: string;
  latestMessageTime?: string;
  linkedWorkspaceId: string;
  membersCount: number;
  ownerId: string;
  unreadMessageCount: number;
  updatedBy: null | string;
  updatedDate: string;
  workspaceId: string;
  customerGroupId: string;
  parentChannelId: null | string;
  appId: string;
  channelType: string;
  avatar?: avatar;
  profilePic?: string;
  contentType?: string;
  groupsId?: string;
  channelSubType?: string;
  members?: members[];
  latestSentMessageTime?: number;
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
  user: user;
  subscriptionDate?: string;
  unSubscriptionDate?: string;
}

interface user {
  address: address;
  city: string;
  email: string;
  firstName: string;
  id: string;
  lastName: string;
  mobile: string;
  profilePic: string;
  subtitle: string;
  userType: string;
}

interface address {
  id: string;
  apartmentName: string;
  buildingTowerName: string;
  city: string;
  county: string;
  flatUnitNumber: string;
  formatted: string;
  neighbourhood: string;
  postcode: string;
  stateDistrict: string;
  suburb: string;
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

export interface User {
  mobile: string;
  firstName: string;
  lastName: any;
  city: any;
  email: any;
  id: string;
  userType: any;
  profilePic: any;
  subtitle: any;
  address: any;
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

export interface User {
  mobile: string;
  firstName: string;
  lastName: any;
  city: any;
  email: string;
  id: string;
  userType: any;
  profilePic: any;
  subtitle: any;
  address: any;
}

export interface MembersCount {
  count: number;
}
