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

// export const GetWorkspaceDetails = () => {
//   const { data } = useGetWorkSpaceDetailsByIdQuery(
//     '48d7b446-6f6d-4ee0-86de-a373fae52321'
//   );

//   return data;
// };

// export const VendorInvoiceScreen: React.FC<
//   VendorStackNavProps<'VendorInvoiceScreen'>
// > = ({ navigation }) => {
//   const { width } = useWindowDimensions();
interface VendorScreenProps {}

export const VendorScreen: React.FC<VendorScreenProps> = () => {
  const { width } = useWindowDimensions();

  return (
    <>
      {/* <StatusBar barStyle="dark-content" /> */}
      {/* <SafeAreaView>
        <ScrollView
          style={[styles.parentScrollViewContainer, { width: width }]}
        >
          <VendorInfoCard />
          <OutstandingPaymentCard />
          <InvoiceList />
        </ScrollView>
      </SafeAreaView> */}
      <ScrollView style={[styles.parentScrollViewContainer, { width: width }]}>
        <LinearGradient
          colors={[
            colors.blackLinearGradient.firstcolor,
            colors.blackLinearGradient.secondcolor,
          ]}
          style={{ alignItems: 'center', height: '100%' }}
        >
          {/* <ZonoLogo align="row" /> */}
          <VendorInfoCard />
          <OutstandingPaymentCard />
          <InvoiceList />
        </LinearGradient>
      </ScrollView>
    </>
  );
};
const styles = StyleSheet.create({
  parentScrollViewContainer: {
    backgroundColor: colors.background.color,
    height: '100%',
  },
});
