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
import { PayNowButton } from '@zonofi/payment-stack';
import LinearGradient from 'react-native-linear-gradient';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { Strings, WEBROUTES } from '@zonofi/helpers';
import { useNavigate, useParams } from 'react-router-dom';

export const InvoiceScreen: React.FC = () => {
  const navigate = useNavigate();
  const navigateToPaymentScreen = () => {
    navigate(WEBROUTES.PAYMENT_SCREEN);
  };
  const params = useParams();
  const { invoiceId } = params;
  return (
    <ScrollView contentContainerStyle={{ height: hp(100) }}>
      <LinearGradient
        colors={[
          colors.blackLinearGradient.firstcolor,
          colors.blackLinearGradient.secondcolor,
        ]}
        style={{ alignItems: 'center', minHeight: hp(100) }}
      >
        <View>
          <InvoiceCard invoiceId={invoiceId} />
        </View>
        <OutstandingPaymentCard variant={CardVariant.without_button} />
        <View style={styles.buttonStyle}>
          <PayNowButton textStyle={styles.buttonTextStyle} navigateToPaymentScreen = {() =>{navigateToPaymentScreen()}} />
        </View>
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
    width: wp('94%'),
    alignSelf: 'center',
  },
  buttonTextStyle: {
    fontSize: 18,
  },
});
