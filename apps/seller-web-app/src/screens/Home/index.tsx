import React, { useContext } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { Home, DistributorHome, CompanyHome } from '@zonofi/seller-components';
import { ThemeContext } from '@zonofi/shared';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';

export const HomeLayout = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const userType = useGetLoggedInUserType();
  return userType === 'distributor' ? (
    <DistributorHome />
  ) : (
    <CompanyHome/>
  );
};
