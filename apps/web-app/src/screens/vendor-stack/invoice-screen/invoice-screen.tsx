import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { LinearBackgroundWrapper } from '@zonofi/design-system';
import {
  CardVariant,
  OutstandingPaymentCard,
  InvoiceCard,
} from '@zonofi/vendor-stack';
import { PayNowButton } from '@zonofi/payment-stack';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { WEBROUTES } from '@zonofi/helpers';
import { useNavigate, useParams } from 'react-router-dom';

export const InvoiceScreen: React.FC = () => {
  const navigate = useNavigate();
  const navigateToPaymentScreen = () => {
    navigate(WEBROUTES.PAYMENT_SCREEN);
  };
  const params = useParams();
  const customerInviteData = getCustomerInvite(store.getState());
  const { invoiceId } = params;

  return (
    <LinearBackgroundWrapper>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ height: hp(100), alignItems: 'center' }}
      >
        <View>
          <InvoiceCard invoiceId={invoiceId} />
        </View>
        <OutstandingPaymentCard variant={CardVariant.without_overdue} canUpdatePayment ={false} />
        <View style={styles.buttonStyle}>
          <PayNowButton
            textStyle={styles.buttonTextStyle}
            navigateToPaymentScreen={() => {
              navigateToPaymentScreen();
            }}
          />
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
    marginBottom: hp('1%'),
    marginTop: hp('15%'),
    width: wp('95%'),
    alignSelf: 'center',
  },
  buttonTextStyle: {
    fontSize: 18,
  },
});
