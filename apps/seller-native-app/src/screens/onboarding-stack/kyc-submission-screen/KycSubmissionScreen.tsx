import React from 'react';
import { GradientView } from '@zonofi/seller-design-system';
import { OnboardingStackNavProps } from '../../../navigation';
import { KycSubmitInfo } from '@zonofi/seller-onboarding-stack';
import { View, StyleSheet } from 'react-native';
import { colors } from '@zonofi/shared';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
export const KycSubmissionScreen: React.FC<
  OnboardingStackNavProps<'KycSubmissionScreen'>
> = ({ navigation, route }) => {
  return (
    <GradientView style={styles.container}>
      <KycSubmitInfo />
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
