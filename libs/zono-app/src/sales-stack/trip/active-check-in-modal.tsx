import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { forwardRef, Ref } from 'react';
import { TripConfirmModalWrapper } from './trip-confirm-modal-wrapper';
import { useNavigation } from '@react-navigation/native';
import { useGetChannelDetails } from '@zonofi/chats-common';
import { ZONOAPPROUTES } from '../../constants';
import { useAppSelector, getCheckinCustomer } from '@zonofi/seller-rtk-store';

interface ActiveCheckInModalProps {}

export const ActiveCheckInModal = forwardRef(
  (props: ActiveCheckInModalProps, ref: Ref<BottomSheetModal>) => {
    const navigation = useNavigation();
    const checkinCustomer = useAppSelector(getCheckinCustomer);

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
        buttonText={'Continue'}
        confirmationText={
          'You have successfully checked in at this location. Would you like to proceed?'
        }
        isLoading={channelDetailsIsLoading}
      />
    );
  }
);
