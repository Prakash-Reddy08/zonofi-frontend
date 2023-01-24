import { EventType, Notification } from '@notifee/react-native';

export interface Miscellaneous {
  notificationData: {
    notification?: Notification;
    eventType?: EventType;
  };
  chatsChannelId: string;
  appParams: AppParams;
}

export interface AppParams {
  route: string;
  queryParams: string;
}
