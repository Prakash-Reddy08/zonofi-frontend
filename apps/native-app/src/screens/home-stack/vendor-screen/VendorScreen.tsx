import { HomeStackParamList } from '../../../navigation/stack-param-list';
import React from 'react';
import { ScrollView, useWindowDimensions, StyleSheet } from 'react-native';
import {
  VendorInfoCard,
  OutstandingPaymentCard,
  InvoiceListCard,
  InvoiceListVariants,
} from '@zonofi/vendor-stack';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { LinearBackgroundWrapper } from '@zonofi/design-system';
import { useGetWorkSpaceDetailsByIdQuery } from '@zonofi/store';

export const GetWorkspaceDetails = () => {
  const { data } = useGetWorkSpaceDetailsByIdQuery(
    '48d7b446-6f6d-4ee0-86de-a373fae52321'
  );

  return data;
};

export const VendorScreen: React.FC<HomeStackParamList<'VendorScreen'>> = ({
  navigation,
}) => {
  const { width } = useWindowDimensions();

  return (
    <LinearBackgroundWrapper>
      <ScrollView
        contentContainerStyle={[styles.scrollContainer, { width: width }]}
      >
        <VendorInfoCard />
        <OutstandingPaymentCard />
        <InvoiceListCard variant={InvoiceListVariants.invoice_details} />
      </ScrollView>
    </LinearBackgroundWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  scrollContainer: {
    alignItems: 'center',
    minHeight: hp('100%'),
  },
});
