import { FetchMessagesResponse } from 'pubnub';

export interface ProperFetchMessagesResponse extends FetchMessagesResponse {
  error: boolean;
  error_message: string;
  status: number;
  more?: {
    max: number;
    start: string;
    url: string;
  };
}

export interface MessageCardData {
  header?: string;
  title?: string;
  image?: string;
  subHeading?: string;
  requirement?: string;
  data?: { key: string; value: string; truncate?: boolean }[];
  content?: string[];
  buttons?: {
    id: string;
    text: string;
    color?: string;
    condition: boolean;
  }[];
}
