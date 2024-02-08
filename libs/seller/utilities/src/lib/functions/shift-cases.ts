import {
  EventType,
  MessageAdditionalInfo,
  PaymentAdditionalInfo,
} from '@zonofi/seller-rtk-store';
import { PnGcmMessageType } from '@zonofi/shared';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';

export const getConditionalNavigationShiftCases = (
  navigateToScreen: (stack: string, screen: string, params?: object) => void,
  addInfo: string,
  eventType?: EventType
) => {
  return {
    [PnGcmMessageType.TEXT_MESSAGE]: () => {
      const messageAddInfo = JSON.parse(addInfo) as MessageAdditionalInfo;
      return navigateToScreen(
        SELLER_NATIVE_APP_ROUTES.CHATS_STACK,
        SELLER_NATIVE_APP_ROUTES.CHATBOX_SCREEN,
        { channelId: messageAddInfo.channelId }
      );
    },

    [PnGcmMessageType.TIMELINE]: () => {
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
