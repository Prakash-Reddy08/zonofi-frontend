import React, { useContext } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { InvoiceHelpSectionScreenWrapper } from '@zonofi/seller-components';
import { ThemeContext } from '@zonofi/shared';

export const InvoiceHelpSectionLayout = (props) => {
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
      <InvoiceHelpSectionScreenWrapper {...props} />
    </LinearGradient>
  );
};
