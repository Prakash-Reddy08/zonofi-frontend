import { VendorStackNavProps } from '../../../navigation/stack-param-list';

import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  StyleSheet,
  View,
} from 'react-native';
import {
  DistributorInfoCard,
  InvoiceList,
  OutstandingPaymentCard,
} from '@zonofi/vendor-stack';

import { Invoice, persistor, store } from '@zonofi/store';
import { colors } from '@zonofi/design-system';
import {
  useGetInvoiceQuery,
  userApi,
  useGetWorkSpaceDetailsByIdQuery,
  useLazyGetInvoiceDetailsBySellerQuery,
} from '@zonofi/store';
import { workspaceDetails } from '@zonofi/store';

export const GetWorkspaceDetails = () => {
  const { data } = useGetWorkSpaceDetailsByIdQuery(
    '48d7b446-6f6d-4ee0-86de-a373fae52321'
  );

  return data;
};

export const VendorInvoiceScreen: React.FC<
  VendorStackNavProps<'VendorInvoiceScreen'>
> = ({ navigation }) => {
  const { width } = useWindowDimensions();

  return (
    <>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView>
        <ScrollView
          style={[styles.parentScrollViewContainer, { width: width }]}
        >
          <DistributorInfoCard
            distributorName={''}
            distributorMobile={''}
            distributorAddress={''}
          />
          <OutstandingPaymentCard outstandingAmount={0} overdueAmount={0} />
          <InvoiceList />
        </ScrollView>
      </SafeAreaView>
    </>
  );
};

const styles = StyleSheet.create({
  parentScrollViewContainer: {
    backgroundColor: colors.background.color,
    height: '100%',
  },
});
