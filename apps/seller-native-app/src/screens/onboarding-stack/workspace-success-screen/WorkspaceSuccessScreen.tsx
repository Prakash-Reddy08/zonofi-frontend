import React from 'react';
import { Button } from '@zonofi/seller-design-system';
import { OnboardingStackNavProps } from '../../../navigation';
import { StyleSheet, View } from 'react-native';
import { WorkspaceSuccessInfo } from '@zonofi/seller-onboarding-stack';
import { colors, Strings } from '@zonofi/shared';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { useLazyGetWorkspaceQuery } from '@zonofi/seller-rtk-store';

export const WorkspaceSuccessScreen: React.FC<
  OnboardingStackNavProps<'WorkspaceSuccessScreen'>
> = () => {
  const [fetchWorkspace, workspaceResponse] = useLazyGetWorkspaceQuery();
  const onConfirm = () => {
    fetchWorkspace();
  };

  return (
    <View style={styles.container}>
      <WorkspaceSuccessInfo />
      <Button
        variant="plain"
        style={styles.button}
        text={Strings.COMPLETE_YOUR_KYC}
        onPress={onConfirm}
      />
    </View>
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
  button: {
    backgroundColor: colors.backgroundLinearGradient.firstColor,
    borderRadius: 6,
    paddingVertical: hp(2),
  },
});
