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
    <LinearGradient
      colors={[
        colors.blackLinearGradient.firstcolor,
        colors.blackLinearGradient.secondcolor,
      ]}
      style={[styles.container, { width: width }]}
    >
      <ScrollView
        contentContainerStyle={[styles.scrollContainer, { width: width }]}
      >
        <VendorInfoCard />
        <OutstandingPaymentCard />
        <InvoiceList />
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    height: hp('100%'),
  },
  scrollContainer: {
    alignItems: 'center',
  },
});
