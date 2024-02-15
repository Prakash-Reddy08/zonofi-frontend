import {
  UUIDMetadataObject,
  ChannelMetadataObject,
  ObjectCustom,
  FetchMessagesResponse,
} from 'pubnub';

export type Themes =
  | 'light'
  | 'dark'
  | 'support'
  | 'support-dark'
  | 'event'
  | 'event-dark';

export type ChannelEntity = ChannelMetadataObject<ObjectCustom>;

export type UserEntity = UUIDMetadataObject<ObjectCustom>;

export type ChannelEntityWithMembership = ChannelEntity & {
  membership?: ObjectCustom;
};

export type UserEntityWithMembership = UserEntity & {
  membership?: ObjectCustom;
};

export interface RetryOptions {
  maxRetries: number;
  timeout: number;
  exponentialFactor: number;
}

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
