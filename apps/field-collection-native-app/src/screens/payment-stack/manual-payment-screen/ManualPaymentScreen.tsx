import { PaymentStackNavProps } from '../../../navigation';
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  Button,
  colors,
  GradientView,
} from '@zonofi/field-collection-design-system';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { fontConfig } from '@zonofi/design-system';
import { FIELD_COLLECTION_ROUTES, Strings } from '@zonofi/helpers';
import {
  ClearedInvoicesCard,
  ManualPaymentInfoForm,
} from '@zonofi/field-collection-payment-stack';

export const ManualPaymentScreen: React.FC<PaymentStackNavProps<
  'ManualPaymentScreen'
>> = ({ navigation }) => {
  const childRef = React.useRef(null);

  const navigateToPaymentSuccessScreen = (paymentId: string) => {
    navigation.navigate(FIELD_COLLECTION_ROUTES.PAYMENTSTACK, {
      screen: FIELD_COLLECTION_ROUTES.PAYMENT_SUCCESS_SCREEN,
      params: {
        paymentID: paymentId,
      },
    });
  };

  const handleRecordPayment = () => {
    childRef.current.handlePayment();
  };

 
  return (
    <GradientView>
      <ScrollView>
        <View style={styles.card}>
          <ClearedInvoicesCard />
        </View>
        <ManualPaymentInfoForm
          navigateToPaymentSuccessScreen={(paymentId) => {
            navigateToPaymentSuccessScreen(paymentId);
          }}
        
          ref={childRef}
        />
        <Button
          text={Strings.COLLECT_PAYMENT}
          variant={childRef.current.isFormValid() ? 'gradient' : 'plain'}
          disabled={!childRef.current.isFormValid()}
          style={styles.button}
          onPress={handleRecordPayment}
        />
      </ScrollView>
    </GradientView>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.charlestonGrey.color,
    padding: hp(2),
    borderRadius: 10,
    marginVertical: hp(1.5),
  },
  amount: {
    ...fontConfig.default.circularStdBold,
    fontSize: 28,
    color: colors.white.color,
  },
  enteredAmount: {
    ...fontConfig.default.circularStdMedium,
    fontSize: 14,
    color: colors.white.color,
  },
  button: {
    paddingVertical: hp(3),
    borderRadius: 10,
    marginVertical: hp(2),
  },
});
