import { AuthStackNavProps } from '../../../navigation/stack-param-list';
import React, { useEffect } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { ROUTES } from '@zonofi/zono-money-helpers';
import {
  getCustomerInvite,
  getUserData,
  store,
} from '@zonofi/zono-money-store';
import {
  FadeInView,
  LinearBackgroundWrapper,
  ZonoLogo,
} from '@zonofi/zono-money-design-system';

interface SplashScreen {}

const FADE_IN_DURATION = 3000;

export const SplashScreen: React.FC<AuthStackNavProps<'SplashScreen'>> = ({
  navigation,
}) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.navigate('LoginScreen');
    }, FADE_IN_DURATION + 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <LinearBackgroundWrapper>
      <FadeInView duration={3000}>
        <ZonoLogo align="column" />
      </FadeInView>
    </LinearBackgroundWrapper>
  );
};
