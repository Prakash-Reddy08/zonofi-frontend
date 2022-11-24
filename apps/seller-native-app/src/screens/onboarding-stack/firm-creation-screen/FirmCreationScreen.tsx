import React from 'react';
import { GradientView } from '@zonofi/seller-design-system';
import { OnboardingStackNavProps } from '../../../navigation';
import { StyleSheet, View } from 'react-native';
import { ZonoLogo } from '@zonofi/zono-money-design-system';
import { FirmCreationForm } from '@zonofi/seller-onboarding-stack';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';

export const FirmCreationScreen: React.FC<
  OnboardingStackNavProps<'FirmCreationScreen'>
> = ({ navigation, route }) => {
  const navigateToFirmLocationScreen = () => {
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.FIRM_LOCATION_SCREEN);
  };
  return (
    <GradientView>
      <View style={styles.center}>
        <ZonoLogo align="latest" />
      </View>
      <FirmCreationForm navigate={navigateToFirmLocationScreen} />
    </GradientView>
  );
};

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
});
