import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import moment from 'moment';
import { MessageType, NavigationParams } from '../types';

export const getConditionalNavigationShiftCases = (
  navigateToScreen: (stack: string, screen: string, params?: Object) => void,
  params: NavigationParams
) => {
  return {
    [MessageType.TEXT_MESSAGE]: () => {
      return navigateToScreen(
        SELLER_NATIVE_APP_ROUTES.CHATS_STACK,
        SELLER_NATIVE_APP_ROUTES.CHATBOX_SCREEN,
        { channelId: params.channelId }
      );
    },

    [MessageType.PAYMENT_EVENT]: () => {
      return navigateToScreen(
        SELLER_NATIVE_APP_ROUTES.PAYMENTSTACK,
        SELLER_NATIVE_APP_ROUTES.PAYMENT_DETAILS_SCREEN,
        { paymentId: params.infoId }
      );
    },

    [MessageType.ORDER_EVENT]: () => {
      navigateToScreen(
        SELLER_NATIVE_APP_ROUTES.HOMESTACK,
        SELLER_NATIVE_APP_ROUTES.ORDERS_SCREEN,
        { id: params.infoChannelId, orderId: params.infoOrderId }
      );
    },

    [MessageType.LEDGER_EVENT]: () => {
      navigateToScreen(
        SELLER_NATIVE_APP_ROUTES.HOMESTACK,
        SELLER_NATIVE_APP_ROUTES.ORDERS_SCREEN,
        { id: params.infoChannelId, orderId: params.infoOrderId }
      );
    },

    [MessageType.CLAIM_EVENT]: () => {
      navigateToScreen(
        SELLER_NATIVE_APP_ROUTES.HOMESTACK,
        SELLER_NATIVE_APP_ROUTES.LEDGER_SCREEN,
        {
          id: params?.infoPartyWorkspaceId,
          partyType: params.infoPartyType,
          date: moment(),
        }
      );
    },
    default: () => {
      navigateToScreen(
        SELLER_NATIVE_APP_ROUTES.BOTTOMNAVIGATIONSTACK,
        SELLER_NATIVE_APP_ROUTES.HOMESTACK
      );
    },
  };
};
