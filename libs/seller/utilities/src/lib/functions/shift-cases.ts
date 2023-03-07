import {
  EventType,
  MessageAdditionalInfo,
  PaymentAdditionalInfo,
} from '@zonofi/seller-rtk-store';
import { MessageType } from '@zonofi/shared';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';

export const getConditionalNavigationShiftCases = (
  navigateToScreen: (stack: string, screen: string, params?: object) => void,
  addInfo: string,
  eventType?: EventType
) => {
  return {
    [MessageType.TEXT_MESSAGE || MessageType.TEXT]: () => {
      const messageAddInfo = JSON.parse(addInfo) as MessageAdditionalInfo;
      return navigateToScreen(
        SELLER_NATIVE_APP_ROUTES.CHATS_STACK,
        SELLER_NATIVE_APP_ROUTES.CHATBOX_SCREEN,
        { channelId: messageAddInfo.channelId }
      );
    },

    [MessageType.TIMELINE]: () => {
      switch (eventType) {
        case EventType.Payment: {
          const paymentAddInfo = JSON.parse(addInfo) as PaymentAdditionalInfo;
          return navigateToScreen(
            SELLER_NATIVE_APP_ROUTES.PAYMENTSTACK,
            SELLER_NATIVE_APP_ROUTES.PAYMENT_DETAILS_SCREEN,
            { paymentId: paymentAddInfo.id }
          );
        }

        default:
          break;
      }
    },
    default: () => {
      navigateToScreen(
        SELLER_NATIVE_APP_ROUTES.BOTTOMNAVIGATIONSTACK,
        SELLER_NATIVE_APP_ROUTES.HOMESTACK
      );
    },
  };
};
