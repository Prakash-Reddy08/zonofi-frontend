import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { LinearBackgroundWrapper } from '@zonofi/zono-money-design-system';
import {
  CardVariant,
  OutstandingPaymentCard,
  InvoiceCard,
  OutstandingBottomSheet,
} from '@zonofi/zono-money-vendor-stack';
import { PayNowButton } from '@zonofi/zono-money-payment-stack';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { WEBROUTES } from '@zonofi/zono-money-helpers';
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
        showsVerticalScrollIndicator={false}
        style={{ height: hp(60) }}
      >
        <InvoiceCard invoiceId={invoiceId} />
      </ScrollView>
      <OutstandingBottomSheet triggerNavigation={navigateToPaymentScreen} />
    </LinearBackgroundWrapper>
  );
};
