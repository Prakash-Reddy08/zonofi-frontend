import {
  HomeStackNavProps,
  HomeStackParamList,
  VendorStackNavProps,
} from '../../../navigation/stack-param-list';
import ShimmerPlaceHolder from 'react-native-shimmer-placeholder';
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
  VendorInfoCard,
  OutstandingPaymentCard,
  InvoiceListCard,
  InvoiceListVariants,
} from '@zonofi/vendor-stack';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

import { Invoice, persistor, store } from '@zonofi/store';
import { colors, Shimmer_PlaceHolder } from '@zonofi/design-system';
import {
  useGetInvoiceQuery,
  userApi,
  useGetWorkSpaceDetailsByIdQuery,
} from '@zonofi/store';
import { LinearBackgroundWrapper } from '@zonofi/design-system';
import { workspaceDetails } from '@zonofi/store';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
export const GetWorkspaceDetails = () => {
  const { data } = useGetWorkSpaceDetailsByIdQuery(
    '48d7b446-6f6d-4ee0-86de-a373fae52321'
  );

  return data;
};

export const VendorScreen: React.FC<HomeStackNavProps<'VendorScreen'>> = ({
  navigation,
}) => {
  const { width } = useWindowDimensions();
  const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);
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
