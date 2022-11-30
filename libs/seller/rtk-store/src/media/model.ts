export interface Media {
  mediaID: string;
  contentUrl?: string;
  localPath?: string;
  storageStatus?: string;
  mimeType?: string;
  contentType?: string;
  isLoading?: boolean;
  messageID?: string;
  channelID?: string;
}
export interface MediaRequest {
  fileName: string;
  type: string;
  userId?: string;
  contentType: string;
  destination: string;
  method: string;
  channelId?: string;
  messageId?: string;
}

export interface MediaHeadersRequest {
  destination: string;
  channelId: string;
  fileName: string;
  method: string;
  contentType: string;
  messageId: string;
}
