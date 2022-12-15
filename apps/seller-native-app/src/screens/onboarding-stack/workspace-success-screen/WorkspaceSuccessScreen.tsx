import React, { useEffect } from 'react';
import { Button, GradientView } from '@zonofi/seller-design-system';
import { OnboardingStackNavProps } from '../../../navigation';
import {
  KycIntro,
  WorkspaceSuccessInfo,
} from '@zonofi/seller-onboarding-stack';
import { Strings } from '@zonofi/shared';
import { useLazyGetWorkspaceQuery } from '@zonofi/seller-rtk-store';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import { ScrollView } from 'react-native';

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
      navigation.navigate(SELLER_NATIVE_APP_ROUTES.KYCSTACK, {
        screen: SELLER_NATIVE_APP_ROUTES.KYC_STEPS_SCREEN,
      });
    }
  }, [workspaceResponse]);

  return (
    <GradientView style={{ flex: 1, justifyContent: 'space-between' }}>
      <ScrollView>
        <WorkspaceSuccessInfo />
        <KycIntro />
      </ScrollView>
      <Button
        variant="gradient"
        text={Strings.COMPLETE_YOUR_KYC}
        onPress={navigateToKyc}
      />
    </GradientView>
  );
};
