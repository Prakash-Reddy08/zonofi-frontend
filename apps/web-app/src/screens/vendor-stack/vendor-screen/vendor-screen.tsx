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
import { persistor, store } from '@zonofi/store';
import { colors, ZonoLogo } from '@zonofi/design-system';
import {
  InvoiceList,
  OutstandingPaymentCard,
  VendorInfoCard,
} from '@zonofi/vendor-stack';
import LinearGradient from 'react-native-linear-gradient';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

interface VendorScreenProps {}

export const VendorScreen: React.FC<VendorScreenProps> = () => {
  const { width } = useWindowDimensions();

  return (
    <LinearGradient
      colors={[
        colors.blackLinearGradient.firstcolor,
        colors.blackLinearGradient.secondcolor,
      ]}
      style={{ alignItems: 'center', height: '100%' }}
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
