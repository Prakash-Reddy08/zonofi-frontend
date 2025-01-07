import { useNavigation } from '@react-navigation/native';
import {
  getCurrentChannelId,
  getSuccessOrderModal,
  SuccessOrderModalType,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { ZONOAPPROUTES } from '../../constants';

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
    primaryText: `Order ${type} ${
      type !== SuccessOrderModalType.CANCELLED ? 'Successfully!' : ''
    }`,
    secondaryText: `${
      data?.customerName ? data.customerName + ' order' : 'Order'
    } ${data?.skuCount ? `${`with ${data.skuCount} SKU’s `}` : ''}has been ${
      type === SuccessOrderModalType.CHECKOUT ? 'placed' : type?.toLowerCase()
    }. 
\n ${data?.orderNo ? `Order Number: ${data?.orderNo}` : ''}`,
    primaryBtn: {
      text: currentChannelId
        ? 'Back to thread'
        : isOnlyNavigateToThreads
        ? 'Back to Threads'
        : 'Back to orders',
      onPress: primaryBtnPress,
    },
  };
};
