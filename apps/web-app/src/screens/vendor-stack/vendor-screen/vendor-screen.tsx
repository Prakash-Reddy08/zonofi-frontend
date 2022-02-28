import React from 'react';

import {
  ScrollView,
  useWindowDimensions,
  StyleSheet,
} from 'react-native';

import { colors } from '@zonofi/design-system';
import {
  InvoiceList,
  OutstandingPaymentCard,
  VendorInfoCard,
} from '@zonofi/vendor-stack';
import LinearGradient from 'react-native-linear-gradient';

import {
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';


interface VendorScreenProps {}

export const VendorScreen: React.FC<VendorScreenProps> = () => {
  const { width } = useWindowDimensions();

  return (
    <ScrollView contentContainerStyle={{ height: hp(100) }}>
      <LinearGradient
        colors={[
          colors.blackLinearGradient.firstcolor,
          colors.blackLinearGradient.secondcolor,
        ]}
        style={{ alignItems: 'center', minHeight: hp(100) }}
      >
        <VendorInfoCard />
        <OutstandingPaymentCard />
        <InvoiceList />
      </LinearGradient>
    </ScrollView>
  );
};
