import { EventType, Notification } from '@notifee/react-native';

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
}

export interface AppParams {
  route: string;
  queryParams: string;
  cartCount: number;
}

export type ListInputItem = {
  [key in string]: InputItem[];
};
export interface ListSearchInputItem {
  listInputItem: ListInputItem | object;
  searchTerm: string;
}

export type StringInputItem = {
  [key in string]: string;
};
export type ArithmeticOperatorInputItem = {
  [key: string]: ArithmeticOperator;
};

export type BooleanInputItem = {
  [key: string]: boolean;
};
export interface InputItem {
  id: string | number;
  value: string;
  selected: boolean;
  icon?: string;
  parentId?: string | number;
}
export interface ArithmeticOperator {
  operator: string;
  value: number;
}

export interface FilterInputs {
  arithmeticOperatorInputItem: ArithmeticOperatorInputItem;
  booleanInputItem: BooleanInputItem;
  listInputItem?: ListInputItem | object;
  searchInputItem?: ListSearchInputItem;
  stringInputItem?: StringInputItem | null;
}
