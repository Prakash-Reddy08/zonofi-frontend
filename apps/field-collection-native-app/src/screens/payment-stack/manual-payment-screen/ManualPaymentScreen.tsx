import { PaymentStackNavProps } from '../../../navigation';
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { colors, GradientView } from '@zonofi/field-collection-design-system';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { fontConfig } from '@zonofi/design-system';
import {
  FIELD_COLLECTION_ROUTES,
  ManualPaymentFormRef,
  ManualTabs,
} from '@zonofi/helpers';
import {
  ClearedInvoicesCard,
  ManualInputFormButton,
  ManualPaymentInfoForm,
} from '@zonofi/field-collection-payment-stack';
import _ from 'lodash';

export const ManualPaymentScreen: React.FC<
  PaymentStackNavProps<'ManualPaymentScreen'>
> = ({ navigation, route }) => {
  const paymentRequestId = route?.params?.paymentRequestId;

  const navigateToPaymentSuccessScreen = (paymentId: string) => {
    //@ts-ignore
    navigation.navigate(FIELD_COLLECTION_ROUTES.PAYMENTSTACK, {
      screen: FIELD_COLLECTION_ROUTES.PAYMENT_SUCCESS_SCREEN,
      params: {
        paymentID: paymentId,
      },
    });
  };

  return (
    <GradientView>
      <ScrollView>
        <View style={styles.card}>
          <ClearedInvoicesCard />
        </View>
        <ManualPaymentInfoForm />
        <ManualInputFormButton
          navigate={() => {
            if (paymentRequestId) {
              navigateToPaymentSuccessScreen(paymentRequestId);
            }
          }}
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
