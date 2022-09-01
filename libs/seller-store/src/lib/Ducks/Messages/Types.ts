// import { UserPayload } from "../User/Types";

export interface MessagePayload {
  _id: string;
  messageType: string;
  transactionID: string;
  channelID: string;
  createdAt: number;
  sentTime: number;
  senderID: string;
  text: string;
  system: boolean;
  contentType: string;
  contentUrl: string;
  localPath: string;
  repliedFor: string;
  mimeType: string;
  location: string[];
  storageStatus: string;
  status: string;
  dealStatus: string;
  // additionalInfo: 'Attributes[]';
  // user: UserPayload;
  isLoading: boolean;
  isCommunity: boolean;
  // recipients: 'Recipients[]';
  messageSubtype: string;
  
  
  //   _v: {
  //     type: 'int';
  //     default: 1;
  //   };
}
