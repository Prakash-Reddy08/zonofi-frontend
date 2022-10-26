export interface channelModel {
  accessType: string;
  id: string;
  appChannelIds?: null;
  channelName: string;
  name?: string;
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
  profilePic?: null;
  contentType?: string;
  groupsId?: null;
  channelSubType?: null;
  members?: members[];
  latestSentMessageTime?: string;
  localPath?: string;
  signedUrl?: signedURl;
}

interface signedURl {
  presignedUrl?: string;
}

export interface avatar {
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

export interface members {
  id: string;
  role: string;
  user: user;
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

export interface channelMember {
  userId: string;
  channelId: string;
}

export interface channelAccessType {
  accessType: string;
  channelId: string;
}
