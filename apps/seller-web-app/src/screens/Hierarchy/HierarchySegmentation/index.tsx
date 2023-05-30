import React, { useContext } from 'react';
import { Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { HierarchySegmentationContainer } from '@zonofi/seller-components';
import { ThemeContext } from '@zonofi/shared';

const HierarchySegmentationLayout = (props) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{
        flex: 1,
      }}
    >
      <HierarchySegmentationContainer {...props} />
    </LinearGradient>
  );
};

export default HierarchySegmentationLayout;
