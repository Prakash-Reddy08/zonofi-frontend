import React, { useEffect } from 'react';
import { Button, GradientView } from '@zonofi/seller-design-system';
import { OnboardingStackNavProps } from '../../../navigation';
import { StyleSheet } from 'react-native';
import { WorkspaceSuccessInfo } from '@zonofi/seller-onboarding-stack';
import { colors, Strings } from '@zonofi/shared';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { useLazyGetWorkspaceQuery } from '@zonofi/seller-rtk-store';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';

export const WorkspaceSuccessScreen: React.FC<
  OnboardingStackNavProps<'WorkspaceSuccessScreen'>
> = ({ navigation }) => {
  const [fetchWorkspace, workspaceResponse] = useLazyGetWorkspaceQuery();
  const navigateToKyc = () => {
    fetchWorkspace();
  };

  useEffect(() => {
    if (workspaceResponse.isSuccess && workspaceResponse.data) {
      //@ts-ignore
      navigation.navigate(SELLER_NATIVE_APP_ROUTES.KYC_STEPS_SCREEN);
    }
  }, [workspaceResponse]);

  return (
    <GradientView>
      <WorkspaceSuccessInfo />
      <Button
        variant="gradient"
        text={Strings.COMPLETE_YOUR_KYC}
        onPress={navigateToKyc}
      />
    </GradientView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.crayolaGreen.color,
    flex: 1,
    paddingHorizontal: wp(4),
    paddingTop: hp(20),
    paddingBottom: hp(3),
    justifyContent: 'space-between',
  },
});
