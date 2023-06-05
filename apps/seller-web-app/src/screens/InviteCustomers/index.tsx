import React, { useContext } from 'react';
import { Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { InviteCustomersContainer } from '@zonofi/seller-components';
import { ThemeContext } from '@zonofi/shared';

export const InviteCustomerListLayout = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{
        flex: 1,
      }}
    >
      <InviteCustomersContainer
        containerStyle={{ width: 560, alignSelf: 'center' }}
      />
    </LinearGradient>
  );
};
