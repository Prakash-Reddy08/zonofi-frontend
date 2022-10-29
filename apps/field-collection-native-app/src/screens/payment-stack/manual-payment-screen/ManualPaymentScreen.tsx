import { PaymentStackNavProps } from '../../../navigation';
import React, { useEffect } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { colors, GradientView } from '@zonofi/field-collection-design-system';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { fontConfig } from '@zonofi/zono-money-design-system';
import {
  FIELD_COLLECTION_ROUTES,
  ManualTabs,
} from '@zonofi/zono-money-helpers';
import {
  ClearedInvoicesCard,
  ManualInputFormButton,
  ManualPaymentInfoForm,
} from '@zonofi/field-collection-payment-stack';
import _ from 'lodash';
import { useDispatch } from 'react-redux';
import { updateFormValid, updateManualPaymentSelectedTab } from '@zonofi/zono-money-store';

export const ManualPaymentScreen: React.FC<
  PaymentStackNavProps<'ManualPaymentScreen'>
> = ({ navigation, route }) => {
  const navigateToPaymentSuccessScreen = () => {
    //@ts-ignore
    navigation.navigate(FIELD_COLLECTION_ROUTES.PAYMENTSTACK, {
      screen: FIELD_COLLECTION_ROUTES.PAYMENT_SUCCESS_SCREEN,
    });
  };
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(updateFormValid(false));
    dispatch(updateManualPaymentSelectedTab(ManualTabs.CASH));
  }, [])

  const navigateToPaymentInputScreen = () => {
    //@ts-ignore
    navigation.navigate(FIELD_COLLECTION_ROUTES.PAYMENTSTACK, {
      screen: FIELD_COLLECTION_ROUTES.PAYMENT_INPUT_SCREEN,
      params: { editPayment: true }
    });
  };
  return (
    <GradientView>
      <ScrollView>
        <View style={styles.card}>
          <ClearedInvoicesCard navigate={navigateToPaymentInputScreen} />
        </View>
        <ManualPaymentInfoForm />
      </ScrollView>
      <ManualInputFormButton navigate={navigateToPaymentSuccessScreen} />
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
