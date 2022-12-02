import React from 'react';
import { GradientView } from '@zonofi/seller-design-system';
import { OnboardingStackNavProps } from '../../../navigation';
import {
  FirmLocationBottomSheet,
  FirmLocationMap,
} from '@zonofi/seller-onboarding-stack';
import BottomSheet from '@gorhom/bottom-sheet';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import { getPrincipalInvite } from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import _ from 'lodash';

export const FirmLocationScreen: React.FC<
  OnboardingStackNavProps<'FirmLocationScreen'>
> = ({ navigation, route }) => {
  const hasPrincipalInvite = !_.isEmpty(useAppSelector(getPrincipalInvite));

  const navigateToSuccessScreen = () => {
    if (hasPrincipalInvite) {
      navigation.navigate(
        //@ts-ignore
        SELLER_NATIVE_APP_ROUTES.PRINCIPAL_INVITE_ACCEPT_SCREEN
      );
    } else {
      //@ts-ignore
      navigation.navigate(SELLER_NATIVE_APP_ROUTES.WORKSPACE_SUCCESS_SCREEN);
    }
  };

  const bottomSheetRef = React.useRef<BottomSheet>(null);
  return (
    <GradientView>
      <FirmLocationMap />
      <FirmLocationBottomSheet
        ref={bottomSheetRef}
        navigate={navigateToSuccessScreen}
      />
    </GradientView>
  );
};
