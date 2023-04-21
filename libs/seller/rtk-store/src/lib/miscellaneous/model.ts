import { EventType, Notification } from '@notifee/react-native';
import { FilterInputs } from '../filter';

export enum ChannelType {
  Channel = 'channel',
  Thread = 'thread',
}

export enum ThreadTypesEnum {
  Thread = 'TH',
  IssueThread = 'THT',
  SingleThread = 'THS',
  GroupThread = 'THG',
}
export interface Miscellaneous {
  notificationData: {
    notification?: Notification;
    eventType?: EventType;
  };
  channelInfo: {
    id: string;
    type?: ChannelType;
  };
  sellerStoreData: {
    tokens: {
      token: string;
      refreshToken: string;
      role: string;
    };
  };
  appParams: AppParams;
  selectedFilters?: FilterInputs;
  searchKey?: string;
  selectedChannelWorkspaceID: string;
  cartModalState?: boolean;
  retryPolicies: {
    [id: string]: {
      count: number;
      time: number;
    };
  };
  currentPath: string;
}

export interface AppParams {
  route: string;
  queryParams: string;
  cartCount?: number;
}
