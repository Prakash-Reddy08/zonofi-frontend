export interface MediaItem {
  id: string;
  content?: string;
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

export interface MediaCopyRequest {
  sourceChannelId: string;
  destinationMessageId: string;
  sourceMessageId: string;
  destinationChannelId: string;
}
