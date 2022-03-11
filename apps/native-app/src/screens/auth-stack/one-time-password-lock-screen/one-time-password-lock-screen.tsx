import { OneTimePasswordLock } from '@zonofi/auth-stack';
import { LinearBackgroundWrapper, ZonoLogo } from '@zonofi/design-system';
import { WEBROUTES } from '@zonofi/helpers';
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
