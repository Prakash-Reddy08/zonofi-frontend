import React, { useContext } from 'react';
import { Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { HirerachyGroup } from '@zonofi/seller-components';
import { ThemeContext } from '@zonofi/shared';
const HierarchyGroupLayout = (props) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{
        flex: 1,
      }}
    >
      <HirerachyGroup {...props} />
    </LinearGradient>
  );
};

export default HierarchyGroupLayout;
