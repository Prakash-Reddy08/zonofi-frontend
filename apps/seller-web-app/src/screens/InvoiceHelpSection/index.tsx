import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { InvoiceHelpSectionScreenWrapper } from '@zonofi/seller-components';

export const InvoiceHelpSectionLayout = (props) => {
  return (
    <LinearGradient
      colors={['#21222b', '#000000']}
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
