import { ChannelMetadataObject, ObjectCustom } from 'pubnub';
import { UserEntity } from '@zonofi/pubnub-common';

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

export type UserEntityWithMembership = UserEntity & {
  membership?: ObjectCustom;
};

export interface RetryOptions {
  maxRetries: number;
  timeout: number;
  exponentialFactor: number;
}
