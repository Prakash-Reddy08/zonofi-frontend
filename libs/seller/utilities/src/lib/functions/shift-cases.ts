import {
  EventType,
  MessageAdditionalInfo,
  PaymentAdditionalInfo,
} from '@zonofi/seller-rtk-store';
import { MessageType } from '@zonofi/shared';
// import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';

export const getConditionalNavigationShiftCases = (
  navigateToScreen: (stack: string, screen: string, params?: object) => void,
  addInfo: string,
  eventType?: EventType
) => {
  return {
    [MessageType.TEXT_MESSAGE]: () => {
      const messageAddInfo = JSON.parse(addInfo) as MessageAdditionalInfo;
      return navigateToScreen(
        //TO-DO
        //@ts-ignore
        SELLER_NATIVE_APP_ROUTES.CHATS_STACK,
        //TO-DO
        //@ts-ignore
        SELLER_NATIVE_APP_ROUTES.CHATBOX_SCREEN,
        { channelId: messageAddInfo.channelId }
      );
    },

    [MessageType.TIMELINE]: () => {
      switch (eventType) {
        case EventType.Payment: {
          const paymentAddInfo = JSON.parse(addInfo) as PaymentAdditionalInfo;
          return navigateToScreen(
            //TO-DO
            //@ts-ignore
            SELLER_NATIVE_APP_ROUTES.PAYMENTSTACK,
            //TO-DO
            //@ts-ignore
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
        //TO-DO
        //@ts-ignore
        SELLER_NATIVE_APP_ROUTES.BOTTOMNAVIGATIONSTACK,
        //TO-DO
        //@ts-ignore
        SELLER_NATIVE_APP_ROUTES.HOMESTACK
      );
    },
  };
};
