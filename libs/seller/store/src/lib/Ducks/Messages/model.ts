export interface messageModel {
  status: string;
  additionalInfo: [];
  contentType: string;
  text: string;
  channelID: string;
  senderID: string;
  system: boolean;
  messageType: string;
  location: [];
  isChannel: boolean;
  repliedFor: string;
  _id: string;
  data: items;
  createdAt: number;
  user: user;
  isInDB: boolean;
}

interface items {
  items: [];
}

interface user {
  city: null;
  isTappitUser: boolean;
  subtitle: string;
  firstName: string;
  mobile: string;
  lastName: string;
  systemLastName: string;
  systemFirstName: string;
  id: string;
  inPhoneBook: boolean;
  email: string;
  lastAccessedTime: number;
}
