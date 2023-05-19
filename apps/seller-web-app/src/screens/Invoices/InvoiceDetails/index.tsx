import { InvoiceDetailsScreen } from '@zonofi/seller-components';
import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import EStyleSheet from 'react-native-extended-stylesheet';
import LinearGradient from 'react-native-linear-gradient';

export const InvoiceDetailsLayout = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <LinearGradient
      colors={[
        theme.table.linearGradient.primary,
        theme.table.linearGradient.secondary,
      ]}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={styles.linearGradient}
    >
      <InvoiceDetailsScreen />
    </LinearGradient>
  );
};

const styles = EStyleSheet.create({
  linearGradient: {
    flex: 1,
    borderRadius: 10,
    marginTop: 20,
    marginHorizontal: 10,
  },
});
