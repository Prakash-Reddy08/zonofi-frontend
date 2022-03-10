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
  ZonoLogo,
} from '@zonofi/design-system';
import {
  CardVariant,
  OutstandingPaymentCard,
  InvoiceCard,
} from '@zonofi/vendor-stack';
import {PayNowButton} from  '@zonofi/payment-stack';
import LinearGradient from 'react-native-linear-gradient';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { Strings } from '@zonofi/helpers';
import { Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom';


export const InvoiceScreen: React.FC = () => {
  const { width } = useWindowDimensions();
  const params = useParams();
  const { invoiceId } = params;
  return (
    <ScrollView contentContainerStyle={{ height: hp(100) }}>
    <LinearGradient
      colors={[
        colors.blackLinearGradient.firstcolor,
        colors.blackLinearGradient.secondcolor,
      ]}
      // style={{ alignItems: 'center', height: hp('100%'), width: width }}
      style={{ alignItems: 'center', minHeight: hp(100) }}
    >
      {/* <ScrollView
        contentContainerStyle={[styles.scrollContainer, { width: width }]}
      > */}
        <View>
          <InvoiceCard invoiceId={invoiceId} />
        </View>
        <OutstandingPaymentCard variant={CardVariant.without_button} />
        <View style={styles.buttonStyle}>
          <PayNowButton textStyle={styles.buttonTextStyle} />
        </View>
      {/* </ScrollView> */}
    </LinearGradient>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    alignItems: 'center',
  },
  buttonStyle: {
    flex: 1,
    justifyContent: 'flex-end',
    marginBottom: hp('2%'),
    marginTop: hp('18%'),
    width: wp('90%'),
    alignSelf: 'center',
  },
  buttonTextStyle: {
    fontSize: 18,
  },
});
