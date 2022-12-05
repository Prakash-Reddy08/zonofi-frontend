import React from 'react';
import { GradientView } from '@zonofi/seller-design-system';
import { KycStackNavProps } from '../../../navigation';
import { KycSubmitInfo } from '@zonofi/seller-onboarding-stack';
import { StyleSheet } from 'react-native';
import { colors } from '@zonofi/shared';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';

export const KycSubmissionScreen: React.FC<
  KycStackNavProps<'KycSubmissionScreen'>
> = ({ navigation }) => {
  const navigateOnRejected = () => {
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.KYC_STEPS_SCREEN);
  };

  const navigateOnApproved = () => {
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.BOTTOMNAVIGATIONSTACK, {
      screen: SELLER_NATIVE_APP_ROUTES.HOMESTACK,
    });
  };
  return (
    <GradientView style={styles.container}>
      <KycSubmitInfo
        navigateOnRejected={navigateOnRejected}
        navigateOnApproved={navigateOnApproved}
      />
    </GradientView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: wp(4),
    paddingTop: hp(10),
    paddingBottom: hp(3),
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  button: {
    backgroundColor: colors.backgroundLinearGradient.firstColor,
    borderRadius: 6,
    paddingVertical: hp(2),
  },
});
