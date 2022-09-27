import { OneTimePasswordLock } from '@zonofi/zono-money-auth-stack';
import {
  LinearBackgroundWrapper,
  ZonoLogo,
} from '@zonofi/zono-money-design-system';
import { WEBROUTES } from '@zonofi/zono-money-helpers';
import { AuthStackNavProps } from 'apps/native-app/src/navigation/stack-param-list';
import React from 'react';

interface OneTimePasswordLockScreenProps {}

export const OneTimePasswordLockScreen: React.FC<
  AuthStackNavProps<'OneTimePasswordLockScreen'>
> = ({ navigation }) => {
  const goBack = () => {
    navigation.navigate('LoginScreen');
  };
  return (
    <LinearBackgroundWrapper>
      <ZonoLogo align="column" />
      <OneTimePasswordLock goBack={goBack} />
    </LinearBackgroundWrapper>
  );
};
