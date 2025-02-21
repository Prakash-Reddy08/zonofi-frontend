import { BottomSheetModal } from '@gorhom/bottom-sheet';
import React, { forwardRef, Ref } from 'react';
import { TripWarningModalWrapper } from './trip-warning-modal-wrapper';
import { useNavigation } from '@react-navigation/native';
import { ZONOAPPROUTES } from '../../constants';

interface CheckinRestrictedModalProps {}

export const CheckinRestrictedModal = forwardRef(
  (props: CheckinRestrictedModalProps, ref: Ref<BottomSheetModal>) => {
    const navigation = useNavigation();
    return (
      <TripWarningModalWrapper
        ref={ref}
        heading="Missing Clock In"
        prompt="You cannot check in without clocking in. Please go to Home to clock in."
        buttonText="Go to Home"
        onButtonPress={() =>
          // @ts-ignore
          navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
            screen: ZONOAPPROUTES.HOME_SCREEN,
          })
        }
        onCloseModal={() => {
          navigation.canGoBack() && navigation.goBack();
        }}
      />
    );
  }
);
