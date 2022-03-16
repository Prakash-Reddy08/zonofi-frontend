import {
  HomeStackParamList,
  VendorStackNavProps,
} from '../../../navigation/stack-param-list';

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
import { colors, LinearBackgroundWrapper } from '@zonofi/design-system';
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

export const VendorScreen: React.FC<HomeStackParamList<'VendorScreen'>> = ({
  navigation,
}) => {
  const { width } = useWindowDimensions();

  return (
    <LinearBackgroundWrapper>
      {' '}
      <ScrollView
        contentContainerStyle={[styles.scrollContainer, { width: width }]}
      >
        <VendorInfoCard />
        <OutstandingPaymentCard />
        <InvoiceList />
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
