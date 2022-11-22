export interface MessageModel {
  status: string;
  additionalInfo: [];
  contentType: string;
  text: string;
  channelID: string;
  senderID: string;
  system: boolean;
  messageType: string;
  // location: Location[];
  isChannel: boolean;
  repliedFor: string;
  _id: string;
  data: items;
  createdAt: number;
  user: MessagedUser;
  isInDB: boolean;
}

interface Location {
  latitude: number;
  longitude: number;
}

interface items {
  items: [];
}

export interface MessagedUser {
  city?: null;
  isTappitUser: boolean;
  subtitle?: null;
  firstName: string;
  mobile: string;
  lastName: string;
  systemLastName: string;
  systemFirstName: string;
  id: string;
  workspaceId: string;
  avatar: UserAvatar;
  inPhoneBook: boolean;
  email: string;
  lastAccessedTime: number;
  _id: string;
}
export interface UserAvatar {
  mimeType: string;
  contentUrl: string;
  mediaID: string;
  channelID: string;
  userID: string;
  localPath: string;
  isLoading: boolean;
  messageID: string;
  contentType: string;
  storageStatus: string;
}
