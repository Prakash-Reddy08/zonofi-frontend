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
        heading="Check-in Restricted"
        prompt="You are not allowed to check in to this trip. Please contact your administrator for assistance."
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
