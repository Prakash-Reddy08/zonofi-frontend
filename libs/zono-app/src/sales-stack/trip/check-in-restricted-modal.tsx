import { BottomSheetModal } from '@gorhom/bottom-sheet';
import React, { forwardRef, Ref, useMemo } from 'react';
import { TripWarningModalWrapper } from './trip-warning-modal-wrapper';
import { useNavigation } from '@react-navigation/native';
import { ZONOAPPROUTES } from '../../constants';
import { Strings } from '../../locales';
import { closeChatActionDrawer, dispatch } from '@zonofi/seller-rtk-store';

interface CheckinRestrictedModalProps {
  variant: 'missing-clock-in' | 'missing-stock';
}

export const CheckinRestrictedModal = forwardRef(
  ({ variant }: CheckinRestrictedModalProps, ref: Ref<BottomSheetModal>) => {
    const navigation = useNavigation();
    const data: Record<
      string,
      {
        heading: string;
        prompt: string;
        buttonText: string;
        onPress: () => void;
      }
    > = useMemo(
      () => ({
        'missing-clock-in': {
          heading: Strings.MISSING_CLOCK_IN,
          prompt: Strings.CANNOT_CHECK_IN_WITHOUT_CLOCKING_IN,
          buttonText: Strings.GO_TO_HOME,
          onPress: () => {
            dispatch(closeChatActionDrawer());
            // @ts-ignore
            navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
              screen: ZONOAPPROUTES.HOME_SCREEN,
            });
          },
        },
        'missing-stock': {
          heading: Strings.MISSING_TRIP_STOCK,
          prompt: Strings.CANNOT_CHECK_IN_WITHOUT_TRIP_STOCK,
          buttonText: Strings.GO_TO_FILL_STOCK,
          onPress: () => {
            dispatch(closeChatActionDrawer());
            // @ts-ignore
            navigation.navigate(ZONOAPPROUTES.SALES_STACK, {
              screen: ZONOAPPROUTES.PRODUCT_STOCK_SCREEN,
            });
          },
        },
      }),
      [navigation],
    );

    const { heading, buttonText, onPress, prompt } = useMemo(
      () => data[variant],
      [data, variant],
    );

    return (
      <TripWarningModalWrapper
        ref={ref}
        heading={heading}
        prompt={prompt}
        buttonText={buttonText}
        onButtonPress={() => {
          onPress();
          ref?.current?.dismiss();
        }}
        onCloseModal={() => {
          navigation.canGoBack() && navigation.goBack();
          ref?.current?.dismiss();
        }}
        enablePanDownToClose={false}
      />
    );
  },
);
