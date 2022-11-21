import React from 'react';
import { Button, GradientView } from '@zonofi/seller-design-system';
import { OnboardingStackNavProps } from '../../../navigation';
import { Text } from 'react-native';
import { colors, Strings } from '@zonofi/shared';
import { ZonoLogo } from '@zonofi/zono-money-design-system';
import { GetStartedInfo } from '@zonofi/seller-onboarding-stack';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';

export const GetStartedScreen: React.FC<
  OnboardingStackNavProps<'GetStartedScreen'>
> = ({ navigation, route }) => {
  const navigateToUserInfoScreen = () => {
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.USER_CREATION_SCREEN);
  };
  return (
    <GradientView>
      <ZonoLogo align={'latest-title'} />
      <GetStartedInfo />
      <Button
        variant={'gradient'}
        text={Strings.GET_STARTED}
        onPress={navigateToUserInfoScreen}
      />
    </GradientView>
  );
};
