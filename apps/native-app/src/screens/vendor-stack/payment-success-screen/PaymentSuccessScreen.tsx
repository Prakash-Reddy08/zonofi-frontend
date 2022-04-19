import { VendorStackNavProps } from '../../../navigation/stack-param-list';
// import React from "react";
// import { Text, TouchableOpacity, View } from "react-native";

// export const PaymentSuccessScreen:React.FC<VendorStackNavProps<'PaymentSuccessScreen'>> = ({navigation}) => {
//     return (
//         <View style={{ flex: 1, height: 100,  alignItems: 'center', justifyContent: 'center' }}>
//       <TouchableOpacity onPress={() => {

//      }}><Text>PaymentSuccessScreen</Text></TouchableOpacity>
//     </View>
//     )
// }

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
import {
  Button,
  ButtonVariants,
  colors,
  fontConfig,
  ZonoLogo,
} from '@zonofi/design-system';
import {
  CardVariant,
  OutstandingPaymentCard,
  InvoiceCard,
} from '@zonofi/vendor-stack';
import LinearGradient from 'react-native-linear-gradient';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { ROUTES, Strings } from '@zonofi/helpers';
import {
  AddBankAccountCard,
  DownloadCard,
  PaymentSuccessCard,
  TripCard,
} from '@zonofi/payment-stack';

export const PaymentSuccessScreen: React.FC<
  VendorStackNavProps<'PaymentSuccessScreen'>
> = ({ navigation, route }) => {
  const { width } = useWindowDimensions();
  const navigateToAddBankUPIScreen = () => {
    navigation.navigate(ROUTES.BANKLINKAGESTACK ,{
      screen: ROUTES.ADD_BANK_DETAILS_SCREEN,
    });
  };

  return (
    <LinearGradient
      colors={[
        colors.blackLinearGradient.firstcolor,
        colors.blackLinearGradient.secondcolor,
      ]}
      style={{ alignItems: 'center', height: hp('100%'), width: width }}
    >
      <ScrollView
        contentContainerStyle={[styles.scrollContainer, { width: width }]}
      >
        <PaymentSuccessCard paymentId={route.params.orderId} />
        <AddBankAccountCard navigateToAddBankAccount={navigateToAddBankUPIScreen} />
        <DownloadCard />
        <TripCard />
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    alignItems: 'center',
    marginBottom:hp('12%')
  },
});
