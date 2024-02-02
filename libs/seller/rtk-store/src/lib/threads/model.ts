export interface ThreadOld {
  id: string;
  spaceName: string;
  location: [];
  address: address;
  userId: string;
  createdDate: string;
  updatedDate: string;
  updatedBy: string;
  profilePic: string;
  timeZone: string;
  defaultCurrencyCode: null;
  isoLanguageCode: null;
  businessDetails: businessDetails;
  role: string;
  defaultChannelId: string;
  principal: principals[];
  members?: members[];
  channels: [];
  client: client[];
  clients: [];
  principals: [];
  appId?: string;
  avatar?: avatar;
  channelName?: string;
  accessType?: string;
  contentType?: string;
  unreadMessageCount?: number;
  latestMessageTime: number | undefined;
  latestSentMessageTime: number | undefined;
  linkedWorkspaceId?: any;
  isDefault?: boolean;
  description: string;
  workspaceId?: string;
  channelType?: string;
  membersCount?: membersCount;
  latestMessage?: string;
}

interface membersCount {
  count: number;
  channelId?: string;
  description?: any;
  channelType?: string;
  channelSubType?: string;
  membersCount?: MembersCount;
  linkedWorkspaceId?: string;
}

interface address {
  neighborhood: string;
  suburb: string;
  apartment: string;
  postcode: string;
  city: string;
  state_district: string;
  state: string;
  country: string;
}

interface businessDetails {
  id: string;
  companyName: string;
  gstin: string;
  businessPAN: string;
  mobile: string;
  physicalAddress: string;
  gstPortalUserName: string;
  legalName: string;
  workspaceId: string;
  createdDate: string;
  updatedDate: string;
  isSandBox: boolean;
}

interface members {
  id: string;
  userId: string;
  userRole: string;
  createdDate: string;
  updatedDate: string;
  workspaceId: string;
}

interface client {
  id: string;
  spaceName: string;
  profilePic: string;
  address: address;
  createdDate: string;
  updatedDate: string;
  channels: [];
}

interface principals {
  id: string;
  spaceName: string;
  profilePic: string;
  address: address;
  createdDate: string;
  updatedDate: string;
  channels: [];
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
export interface TotalRecord {
  count: number;
}

export interface SearchedThreadResponse {
  members: Member2[];
  groupThreads: GroupThread[];
  issueThreads: IssueThread[];
}

export interface Member2 {
  channelName: string;
  userId: string;
  channelId: string;
  description: any;
  channelType: string;
  channelSubType: string;
  createdDate: string;
  updatedDate: string;
  membersCount: number;
  members: any[];
}

export interface GroupThread {
  channelName: string;
  channelId: string;
  description: string;
  channelType: string;
  channelSubType: string;
  createdDate: string;
  updatedDate: string;
  membersCount: MembersCount;
  members: string | undefined[];
}

interface MembersCount {
  count: number;
}

export interface IssueThread {
  channelName: string;
  channelId: string;
  description: string;
  channelType: string;
  channelSubType: string;
  createdDate: string;
  updatedDate: string;
  membersCount: MembersCount;
  members: string[];
}
export interface ThreadUser {
  mobile: string;
  firstName: string;
  lastName?: any;
  city?: any;
  email: string;
  id: string;
  userType?: any;
  profilePic?: any;
  subtitle?: any;
  address?: any;
}

export interface ThreadMembers {
  user: ThreadUser;
  id: string;
  role: string;
  isRemoved: boolean;
  hasLeft: boolean;
  subscriptionDate: Date;
  unSubscriptionDate?: any;
}

export interface ThreadMembersCount {
  count: number;
}

export interface CreateThreadResponse {
  id: string;
  channelName: string;
  linkedWorkspaceId?: any;
  accessType: string;
  profilePic?: any;
  contentType?: any;
  createdDate: Date;
  updatedDate: Date;
  updatedBy: string;
  workspaceId?: any;
  description: string;
  ownerId: string;
  isDefault: boolean;
  customerGroupId?: any;
  groupsId?: any;
  appId?: any;
  parentChannelId?: any;
  channelType: string;
  channelSubType: string;
  members: ThreadMembers[];
  membersCount: ThreadMembersCount;
}
