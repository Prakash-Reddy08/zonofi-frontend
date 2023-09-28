import React, { useContext } from 'react';
import {
  LinearGradientCard,
  ListingPageBaseLayout,
  ThemeContext,
} from '@zonofi/shared';
import { CustomHeader } from '@zonofi/seller-design-system';
import { SupportCustomersList } from '@zonofi/support-components';

const Customers: React.FC = () => {
  const currentTheme = useContext(ThemeContext);

  const { theme } = currentTheme;
  return (
    <ListingPageBaseLayout colors={Object.values(theme.linearGradient)}>
      <CustomHeader
        left={['heading']}
        right={[]}
        heading={{ text: 'Customers' }}
      />
      <LinearGradientCard
        cardStyle={{
          flex: 1,
          borderRadius: 4,
          zIndex: -1,
        }}
      >
        <SupportCustomersList />
      </LinearGradientCard>
    </ListingPageBaseLayout>
  );
};

export const SupportCustomersScreen = Customers;
