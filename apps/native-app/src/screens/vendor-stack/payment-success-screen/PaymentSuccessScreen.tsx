import { VendorStackNavProps } from "../../../navigation/stack-param-list";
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
import { Strings } from '@zonofi/helpers';
import { AddBankAccountCard, DownloadCard, MaskedCard, PaymentSuccessCard, TripCard } from '@zonofi/payment-stack';


// interface PaymentSuccessScreenProps {}

// export const PaymentSuccessScreen: React.FC<PaymentSuccessScreenProps> = () => {
export const PaymentSuccessScreen:React.FC<VendorStackNavProps<'PaymentSuccessScreen'>> = ({navigation}) => {
  const { width } = useWindowDimensions();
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
      {/* <Text style={styles.textStyle}>
          Make Payment
      </Text> */}
      <PaymentSuccessCard/>
      {/* <MaskedCard/> */}
      <AddBankAccountCard/>
      <DownloadCard/>
      <TripCard/>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    alignItems: 'center',
  },
//   textStyle:{
//       marginTop:wp('5%'),
//       flex:1,
//       fontSize:20,
//       fontFamily : fontConfig.default.circularStdRegular.fontFamily,
//       fontWeight: fontConfig.default.circularStdRegular.fontWeight,
//       color: colors.zonoWhite.color,
//       alignSelf:'flex-start',
//       marginHorizontal:wp('10%'),
//       paddingLeft:wp('5%')
//   }
});