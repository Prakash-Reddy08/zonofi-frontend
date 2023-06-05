import React, { useContext } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { AddCustomerGroups } from '@zonofi/seller-components';
import { ThemeContext } from '@zonofi/shared';

export const AddTeamGroupsLayout = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{
        flex: 1,
      }}
    >
      <AddCustomerGroups />
    </LinearGradient>
  );
};
