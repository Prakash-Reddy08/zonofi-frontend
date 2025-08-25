import { useNavigation } from '@react-navigation/native';
import {
  getCurrentChannelId,
  getSuccessOrderModal,
  SuccessOrderModalType,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { ZONOAPPROUTES } from '../../constants';
import { Strings } from '../../locales';

type Params = {
  onClose: () => void;
};
export const useSuccessOrder = ({ onClose }: Params) => {
  const currentChannelId = useAppSelector(getCurrentChannelId);
  const { type, isOnlyNavigateToThreads, data } =
    useAppSelector(getSuccessOrderModal);
  const navigation = useNavigation<any>();
  const primaryBtnPress = React.useCallback(() => {
    onClose();
    if (currentChannelId) {
      navigation?.navigate(ZONOAPPROUTES.THREADS_STACK, {
        screen: ZONOAPPROUTES.CONVERSATION_SCREEN,
      });
    } else if (isOnlyNavigateToThreads) {
      navigation?.navigate(ZONOAPPROUTES.THREADS_STACK, {
        screen: ZONOAPPROUTES.THREAD_SCREEN,
      });
    } else {
      navigation?.goBack();
    }
  }, [navigation, currentChannelId, isOnlyNavigateToThreads]);

  return {
    primaryText: `${Strings.ORDER} ${type} ${
      type !== SuccessOrderModalType.CANCELLED ? Strings.SUCCESSFULLY : ''
    }`,
    secondaryText:
      type === SuccessOrderModalType.CANCELLED
        ? Strings.ORDER_CANCELLED_SUCCESS.replace('X', String(data?.orderNo))
        : Strings.ORDER_PLACED_SUCCESS.replace(
            'X',
            (data?.skuCount || 0)?.toString(),
          ).replace('Y', String(data?.orderNo)),
    primaryBtn: {
      text: currentChannelId
        ? Strings.BACK_TO_THREAD
        : isOnlyNavigateToThreads
          ? Strings.BACK_TO_THREADS
          : Strings.BACK_TO_ORDERS,
      onPress: primaryBtnPress,
    },
  };
};
