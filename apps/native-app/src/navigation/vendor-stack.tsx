import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { colors, fontConfig, Header } from '@zonofi/design-system';
import { Strings } from '@zonofi/helpers';
import React from 'react';
import { Text, StyleSheet, TouchableOpacity } from 'react-native';
import {
  PaymentLoadingScreen,
  PaymentSuccessScreen,
  VendorDetailScreen,
  InvoiceScreen,
  VendorPaymentDetailsScreen,
  VendorPaymentScreen,
  UpiOptionsScreen,
  VendorHomeScreen,
  DownloadReceiptScreen,
  UpiPaymentVerificationTimerScreen,
  UpiQRCodeScreen,
} from '../screens';
import { VendorStackParamList } from './stack-param-list';
import Share from '../assets/svgs/share.svg';
import _ from 'lodash';

const Stack = createNativeStackNavigator<VendorStackParamList>();
type VendorStackProps = {};

export const VendorStack: React.FC<VendorStackProps> = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        header: ({ navigation }) => <Header navigation={navigation} />,
      }}
    >
      <Stack.Screen
        name={'DownloadReceiptScreen'}
        component={DownloadReceiptScreen}
        // options={({ route }) => ({
        //   header: ({ navigation }) => (
        //     <Header
        //       navigation={navigation}
        //       headerRight={
        //         <TouchableOpacity
        //           onPress={() => {
        //             donwloadRecieptOnNative(
        //               '1fc4e22c-f126-49ca-94ad-3dd3ee05cc1e'
        //             );
        //           }}
        //         >
        //           <Share />
        //         </TouchableOpacity>
        //       }
        //     />
        //   ),
        // })}
      />
      <Stack.Screen
        name={'VendorHomeScreen'}
        component={VendorHomeScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name={'VendorPaymentScreen'}
        component={VendorPaymentScreen}
      />
      <Stack.Screen
        name={'VendorPaymentDetailsScreen'}
        component={VendorPaymentDetailsScreen}
      />

      <Stack.Screen
        name={'VendorDetailScreen'}
        component={VendorDetailScreen}
      />
      <Stack.Screen
        name={'PaymentSuccessScreen'}
        component={PaymentSuccessScreen}
      />
      <Stack.Screen
        name={'PaymentLoadingScreen'}
        component={PaymentLoadingScreen}
      />
      <Stack.Screen name={'InvoiceScreen'} component={InvoiceScreen} />
      <Stack.Screen name={'UpiOptionsScreen'} component={UpiOptionsScreen} />
      {/* <Stack.Screen
        name={'DownloadReceiptScreen'}
        component={DownloadReceiptScreen}
        options={{
          header: ({ navigation }) => (
            <Header navigation={navigation} headerRight={<Share />} />
          ),
        }}
      /> */}
      <Stack.Screen
        name={'UpiPaymentVerificationTimerScreen'}
        component={UpiPaymentVerificationTimerScreen}
      />
      <Stack.Screen name={'UpiQRCodeScreen'} component={UpiQRCodeScreen} />
    </Stack.Navigator>
  );
};

const styles = StyleSheet.create({
  fontStyle: {
    fontSize: 14,
    fontFamily: fontConfig.default.circularStdMedium.fontFamily,
    fontWeight: fontConfig.default.circularStdMedium.fontWeight,
    color: colors.zonoWhite.color,
    alignSelf: 'center',
    paddingLeft: 10,
  },
});
