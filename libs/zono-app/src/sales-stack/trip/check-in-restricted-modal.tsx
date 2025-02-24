import { BottomSheetModal } from '@gorhom/bottom-sheet';
import React, { forwardRef, Ref } from 'react';
import { TripWarningModalWrapper } from './trip-warning-modal-wrapper';
import { useNavigation } from '@react-navigation/native';
import { Strings, ZONOAPPROUTES } from '../../constants';

interface CheckinRestrictedModalProps {}

export const CheckinRestrictedModal = forwardRef(
  (props: CheckinRestrictedModalProps, ref: Ref<BottomSheetModal>) => {
    const navigation = useNavigation();
    return (
      <TripWarningModalWrapper
        ref={ref}
        heading={Strings.MISSING_CLOCK_IN}
        prompt={Strings.CANNOT_CHECK_IN_WITHOUT_CLOCKING_IN}
        buttonText={Strings.GO_TO_HOME}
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
