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
  isRemoved: boolean;
  hasLeft: boolean;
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
