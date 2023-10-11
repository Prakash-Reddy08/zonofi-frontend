import React, { useContext } from 'react';
import {
  ListingPageBaseLayout,
  ListingPageBodyBaseLayout,
  ThemeContext,
} from '@zonofi/shared';
import { CustomHeader } from '@zonofi/seller-design-system';
import { SupportCustomersList } from '@zonofi/support-components';
import { getConfigByTableKey, useAppSelector } from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { View } from 'react-native';

const Customers: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const columnConfig = useAppSelector(getConfigByTableKey('supportCustomers'));
  const columns = useReactTableCell(columnConfig);
  return (
    <ListingPageBaseLayout
      colors={Object.values([
        theme.table.linearGradient.primary,
        theme.table.linearGradient.secondary,
      ])}
    >
      <View style={{ paddingVertical: 10, paddingHorizontal: 12 }}>
        <CustomHeader
          left={['heading']}
          right={[]}
          heading={{ text: 'Customers' }}
          subHeading={{
            text: 'Below are the list of all principals and distributors assigned to you.',
          }}
        />
      </View>

      <ListingPageBodyBaseLayout>
        <SupportCustomersList columns={columns} />
      </ListingPageBodyBaseLayout>
    </ListingPageBaseLayout>
  );
};

export const SupportCustomersScreen = Customers;
