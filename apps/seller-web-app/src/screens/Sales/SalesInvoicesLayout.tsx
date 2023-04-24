import React, { useContext } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { SalesInvoiceScreen } from '@zonofi/seller-components';
import { ThemeContext } from '@zonofi/shared';

const SalesInvoicesLayout = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{ flex: 1 }}
    >
      <LinearGradient
        colors={[
          theme.table.linearGradient.primary,
          theme.table.linearGradient.secondary,
        ]}
        start={{ y: 0.0, x: 0.0 }}
        end={{ y: 1.0, x: 0.0 }}
        style={{
          flex: 1,
          marginHorizontal: 10,
          marginTop: 20,
          borderRadius: 10,
        }}
      >
        <SalesInvoiceScreen />
      </LinearGradient>
    </LinearGradient>
  );
};

export default SalesInvoicesLayout;
