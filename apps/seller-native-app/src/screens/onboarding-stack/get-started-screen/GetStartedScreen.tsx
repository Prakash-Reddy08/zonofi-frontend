import React from 'react';
import { Button, GradientView } from '@zonofi/seller-design-system';
import { OnboardingStackNavProps } from '../../../navigation';
import { Strings } from '@zonofi/shared';
import { ZonoLogo } from '@zonofi/zono-money-design-system';
import { GetStartedInfo } from '@zonofi/seller-onboarding-stack';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import { getUserData } from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import _ from 'lodash';
import { ScrollView } from 'react-native';

export const GetStartedScreen: React.FC<
  OnboardingStackNavProps<'GetStartedScreen'>
> = ({ navigation, route }) => {
  const userName = useAppSelector(getUserData)?.firstName;
  const navigateToNextScreen = () => {
    if (!_.isEmpty(userName)) {
      //@ts-ignore
      navigation.navigate(SELLER_NATIVE_APP_ROUTES.FIRM_CREATION_SCREEN);
    } else {
      //@ts-ignore
      navigation.navigate(SELLER_NATIVE_APP_ROUTES.USER_CREATION_SCREEN);
    }
  };
  return (
    <GradientView>
      <ScrollView>
        <ZonoLogo align={'latest-title'} />
        <GetStartedInfo />
      </ScrollView>
      <Button
        variant={'gradient'}
        text={Strings.GET_STARTED}
        onPress={navigateToNextScreen}
      />
    </GradientView>
  );
};
