import React from 'react';
import { GradientView } from '@zonofi/seller-design-system';
import { OnboardingStackNavProps } from '../../../navigation';
import { StyleSheet, Text, View } from 'react-native';
import { colors, fontConfig, Strings } from '@zonofi/shared';
import { ZonoLogo } from '@zonofi/zono-money-design-system';
import { UserInfoForm } from '@zonofi/seller-onboarding-stack';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { UserCreationButton } from '@zonofi/seller-auth-stack-native';

export const UserCreationScreen: React.FC<
  OnboardingStackNavProps<'UserCreationScreen'>
> = ({ navigation, route }) => {
  const navigateToFirmCreation = () => {
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.FIRM_CREATION_SCREEN);
  };
  return (
    <GradientView>
      <KeyboardAwareScrollView enableOnAndroid={true}>
        <View style={styles.center}>
          <ZonoLogo align="latest" />
          <Text style={styles.regularText}>{Strings.INTRO}</Text>
        </View>
        <UserInfoForm />
      </KeyboardAwareScrollView>
      <UserCreationButton navigate={navigateToFirmCreation} />
    </GradientView>
  );
};

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
  regularText: {
    ...fontConfig.default.regular,
    fontSize: 16,
    color: colors.white.color,
    textAlign: 'center',
  },
});
