import React, { useContext } from 'react';
import { ViewAllCustomer } from '@zonofi/seller-components';
import LinearGradient from 'react-native-linear-gradient';
import { ThemeContext } from '@zonofi/shared';

const DaybookViewAllDueByCustomer = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <LinearGradient
      colors={Object.values(theme.linearGradient)}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        flex: 1,
      }}
    >
      <ViewAllCustomer />
    </LinearGradient>
  );
};

export default DaybookViewAllDueByCustomer;
