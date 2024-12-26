import { useNavigation } from '@react-navigation/native';
import { getCurrentChannelId, useAppSelector } from '@zonofi/seller-rtk-store';
import React from 'react';
import { ZONOAPPROUTES } from '../../constants';

type Params = {
  onClose: () => void;
};
export const useSuccessOrder = ({ onClose }: Params) => {
  const currentChannelId = useAppSelector(getCurrentChannelId);
  const navigation = useNavigation<any>();
  const primaryBtnPress = React.useCallback(() => {
    if (currentChannelId) {
      onClose();
      navigation?.navigate(ZONOAPPROUTES.THREADS_STACK, {
        screen: ZONOAPPROUTES.CONVERSATION_SCREEN,
      });
    } else {
      onClose();
      navigation?.goBack();
    }
  }, [navigation, currentChannelId]);

  return {
    primaryText: 'Order Cancelled',
    secondaryText: 'Order Cancelled Successfully',
    primaryBtn: {
      text: currentChannelId ? 'Back to thread' : 'Back to orders',
      onPress: primaryBtnPress,
    },
  };
};
