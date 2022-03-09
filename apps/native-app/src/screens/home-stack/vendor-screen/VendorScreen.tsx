import {
  HomeStackParamList,
  VendorStackNavProps,
} from '../../../navigation/stack-param-list';
import ShimmerPlaceHolder from 'react-native-shimmer-placeholder' 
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
  InvoiceList,
  OutstandingPaymentCard,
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
import { workspaceDetails } from '@zonofi/store';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder'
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
  const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient)
  return (
    <LinearGradient
      colors={[
        colors.blackLinearGradient.firstcolor,
        colors.blackLinearGradient.secondcolor,
      ]}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={[styles.scrollContainer, { width: width }]}
      >
        <VendorInfoCard />
        <OutstandingPaymentCard />
        
        {/* <ShimmerPlaceHolder LinearGradient={LinearGradient} duration={300}>  */}
        {/* <Shimmer_PlaceHolder duration={300}> */}
        <InvoiceList />
        {/* </ShimmerPlaceHolder> */}
        {/* </Shimmer_PlaceHolder> */}
      </ScrollView>
    </LinearGradient>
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
