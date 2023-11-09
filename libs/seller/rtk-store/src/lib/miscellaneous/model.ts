import { EventType, Notification } from '@notifee/react-native';
import { OrderImportSourceEnum } from '../helpers';
import { ZONOAPPROUTES } from '@zonofi/zono-app';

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
  selectedChannelWorkspaceID: string;
  cartModalState?: boolean;
  extendedCartState?: boolean;
  retryPolicies: {
    [id: string]: {
      count: number;
      time: number;
    };
  };
  navigateFromChannel: string;
  headerVisible?: boolean;
  selectedCustomer?: string;
  version?: string;
  runTour?: boolean;
  selectedCartTab: OrderImportSourceEnum;
  activeKeyboardHandler: any;
  bottomTabBarHeight: number;
  tabsCurrentIndex: {
    [screen: string]: number;
  };
  selectedPos: string[];
}

export interface AppParams {
  route: string;
  queryParams: string;
  cartCount?: number;
}
