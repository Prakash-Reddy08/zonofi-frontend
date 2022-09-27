import { OneTimePasswordLock } from '@zonofi/zono-money-auth-stack';
import {
  LinearBackgroundWrapper,
  ZonoLogo,
} from '@zonofi/zono-money-design-system';
import { WEBROUTES } from '@zonofi/zono-money-helpers';
import React from 'react';
import { useNavigate } from 'react-router-dom';

interface OneTimePasswordLockScreenProps {}

export const OneTimePasswordLockScreen: React.FC<
  OneTimePasswordLockScreenProps
> = () => {
  const navigation = useNavigate();
  const goBack = () => {
    navigation(WEBROUTES.LOGIN_SCREEN);
  };
  return (
    <LinearBackgroundWrapper headerShown={false}>
      <ZonoLogo align="column" />
      <OneTimePasswordLock goBack={goBack} />
    </LinearBackgroundWrapper>
  );
};
