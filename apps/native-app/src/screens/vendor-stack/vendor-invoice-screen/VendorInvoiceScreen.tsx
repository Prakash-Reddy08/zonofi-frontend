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
  VendorInfoCard,
  InvoiceList,
  OutstandingPaymentCard,
} from '@zonofi/vendor-stack';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

import { Invoice, persistor, store } from '@zonofi/store';
import { colors } from '@zonofi/design-system';
import {
  useGetInvoiceQuery,
  userApi,
  useGetWorkSpaceDetailsByIdQuery,
} from '@zonofi/store';
import { workspaceDetails } from '@zonofi/store';
import LinearGradient from 'react-native-linear-gradient';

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
    <LinearGradient
      colors={[
        colors.blackLinearGradient.firstcolor,
        colors.blackLinearGradient.secondcolor,
      ]}
      style={{
        alignItems: 'center',
        height: hp(100),
      }}
    >
      <VendorInfoCard />
      <OutstandingPaymentCard />
      <InvoiceList />
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  parentScrollViewContainer: {
    backgroundColor: colors.background.color,
    height: '100%',
  },
});
