import { EventType, Notification } from '@notifee/react-native';

export interface Miscellaneous {
  notificationData: {
    notification?: Notification;
    eventType?: EventType;
  };
  microAppVisited: boolean;
}
