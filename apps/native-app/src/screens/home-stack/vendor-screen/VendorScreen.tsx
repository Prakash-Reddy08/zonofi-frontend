import {
  HomeStackNavProps,
} from '../../../navigation/stack-param-list';
import React, {  } from 'react';
import {
  ScrollView,
  useWindowDimensions,
  StyleSheet,
} from 'react-native';
import {
  VendorInfoCard,
  OutstandingPaymentCard,
  InvoiceListCard,
  InvoiceListVariants,
} from '@zonofi/vendor-stack';
import {
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import {
  useGetWorkSpaceDetailsByIdQuery,
} from '@zonofi/store';
import { LinearBackgroundWrapper } from '@zonofi/design-system';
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
    <LinearBackgroundWrapper >
      <ScrollView
        contentContainerStyle={[styles.scrollContainer, { width: width }]}
      >
        <VendorInfoCard />
        <OutstandingPaymentCard />
        <InvoiceListCard variant={InvoiceListVariants.invoice_details} navigateToListItem={() => {}} />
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
