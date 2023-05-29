import { ReceivingPaymentsDetailsScreen } from '@zonofi/seller-components';
import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import EStyleSheet from 'react-native-extended-stylesheet';
import LinearGradient from 'react-native-linear-gradient';

export const ReceivingPaymentsDetailsLayout = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <LinearGradient
      colors={Object.values(theme.linearGradient)}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={styles.linearGradient}
    >
      <ReceivingPaymentsDetailsScreen />
    </LinearGradient>
  );
};

const styles = EStyleSheet.create({
  linearGradient: {
    flex: 1,
  },
});
