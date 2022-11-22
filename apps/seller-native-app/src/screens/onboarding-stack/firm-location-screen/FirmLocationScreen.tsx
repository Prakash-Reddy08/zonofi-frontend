import React, { useState } from 'react';
import { GradientView } from '@zonofi/seller-design-system';
import { OnboardingStackNavProps } from '../../../navigation';
import {
  FirmLocationBottomSheet,
  FirmLocationMap,
} from '@zonofi/seller-onboarding-stack';
import BottomSheet from '@gorhom/bottom-sheet';
import { useAppSelector } from '@zonofi/seller-utilities';
import { getFirmName, getPrincipalInvite } from '@zonofi/seller-rtk-store';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';

export const FirmLocationScreen: React.FC<
  OnboardingStackNavProps<'FirmLocationScreen'>
> = ({ navigation, route }) => {
  const navigateToSuccessScreen = () => {
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.WORKSPACE_SUCCESS_SCREEN);
  };

  const bottomSheetRef = React.useRef<BottomSheet>(null);
  const principalInvite = useAppSelector(getPrincipalInvite);
  let address = '';
  if (principalInvite.length > 0) {
    const inviteDetails = principalInvite[0].inviteDetails;
    address = `${inviteDetails.physicalAddress.address1}, ${inviteDetails.physicalAddress.address2}, ${inviteDetails.cityName}, ${inviteDetails.postalCode}`;
  } else {
  }
  const firmName = useAppSelector(getFirmName);

  const [userAddress, setUserAddress] = useState(address);
  return (
    <GradientView>
      <FirmLocationMap
        userAddress={userAddress}
        setUserAddress={setUserAddress}
      />
      <FirmLocationBottomSheet
        ref={bottomSheetRef}
        userAddress={userAddress}
        firmName={firmName}
        navigate={navigateToSuccessScreen}
      />
    </GradientView>
  );
};
