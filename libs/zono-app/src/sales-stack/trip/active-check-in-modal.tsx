import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { forwardRef, Ref } from 'react';
import { TripConfirmModalWrapper } from './trip-confirm-modal-wrapper';
import { useNavigation } from '@react-navigation/native';
import { useGetChannelDetails } from '@zonofi/chats-common';
import { ZONOAPPROUTES } from '../../constants';
import {
  useAppSelector,
  getCurrentChannel,
  getActiveVisitCustomer,
} from '@zonofi/seller-rtk-store';
import { Strings } from '../../locales';

interface ActiveCheckInModalProps {
  variant: 'home' | 'threads';
}

export const ActiveCheckInModal = forwardRef(
  ({ variant }: ActiveCheckInModalProps, ref: Ref<BottomSheetModal>) => {
    const navigation = useNavigation();
    const checkinCustomer = useAppSelector(getActiveVisitCustomer);
    const currentChannel = useAppSelector(getCurrentChannel);

    const { getChannelDetailsByCustomer, channelDetailsIsLoading } =
      useGetChannelDetails({
        onSuccess: (data) => {
          ref?.current?.dismiss();
          // @ts-ignore
          navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
            screen: ZONOAPPROUTES.CONVERSATION_SCREEN,
          });
        },
      });

    const onButtonPress = () => {
      if (checkinCustomer?.id)
        getChannelDetailsByCustomer(checkinCustomer?.id, 'C');
    };

    return (
      <TripConfirmModalWrapper
        ref={ref}
        onButtonPress={onButtonPress}
        buttonText={Strings.CONTINUE}
        confirmationText={
          variant === 'home'
            ? Strings.CHECKOUT_BEFORE_CLOCKOUT_PROMPT_X.replace(
                'X',
                checkinCustomer?.name || 'current customer'
              )
            : Strings.CHECKOUT_BEFORE_CHECKIN_PROMPT_X_Y.replace(
                'Y',
                `${currentChannel?.channelName || 'this customer'}`
              ).replace('X', `${checkinCustomer?.name || 'previous customer'}`)
        }
        isLoading={channelDetailsIsLoading}
      />
    );
  }
);
