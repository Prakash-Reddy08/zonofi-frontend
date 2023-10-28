// import { PrincipalSelectionScreen } from '@zonofi/commerce-masters-stack';
import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import LinearGradient from 'react-native-linear-gradient';

export const PrincipalSelectionLayout = (props) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        flex: 1,
      }}
    >
      {/* <PrincipalSelectionScreen {...props} /> */}
    </LinearGradient>
  );
};
