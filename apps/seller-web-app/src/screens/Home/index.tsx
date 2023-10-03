import React, { useContext } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { Home, DistributorHome } from '@zonofi/seller-components';
import { ThemeContext } from '@zonofi/shared';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';

export const HomeLayout = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const userType = useGetLoggedInUserType();
  return userType === 'distributor' ? (
    <DistributorHome />
  ) : (
    <LinearGradient
      colors={Object.values(theme.linearGradient)}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        flex: 1,
        flexDirection: 'row',
      }}
    >
      <Home />
    </LinearGradient>
  );
};
