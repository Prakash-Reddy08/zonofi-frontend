import { ChannelMetadataObject, ObjectCustom } from 'pubnub';

export type Themes =
  | 'light'
  | 'dark'
  | 'support'
  | 'support-dark'
  | 'event'
  | 'event-dark';

export type ChannelEntity = ChannelMetadataObject<ObjectCustom>;

export type ChannelEntityWithMembership = ChannelEntity & {
  membership?: ObjectCustom;
};

export interface RetryOptions {
  maxRetries: number;
  timeout: number;
  exponentialFactor: number;
}
