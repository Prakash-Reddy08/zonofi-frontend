import React from 'react';
import {
  ScrollView,
  useWindowDimensions,
  StyleSheet,
  View,
} from 'react-native';
import {
  BackButton,
  colors,
  Header,
  LinearBackgroundWrapper,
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
    <LinearBackgroundWrapper>
      <ScrollView
        contentContainerStyle={{ height: hp(100), alignItems: 'center' }}
        stickyHeaderIndices={[0]}
      >
        <Header headerLeft={<BackButton />} />
        <View>
          <InvoiceCard invoiceId={invoiceId} />
        </View>
        <OutstandingPaymentCard variant={CardVariant.without_overdue} />
        <View style={styles.buttonStyle}>
          <PayNowButton textStyle={styles.buttonTextStyle} navigateToPaymentScreen = {() =>{navigateToPaymentScreen()}} />
        </View>
      </ScrollView>
    </LinearBackgroundWrapper>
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
    marginTop: hp('15%'),
    width: wp('94%'),
    alignSelf: 'center',
  },
  buttonTextStyle: {
    fontSize: 18,
  },
});
