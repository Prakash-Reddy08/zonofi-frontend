import { PaymentStackNavProps } from '../../../navigation';
import React from 'react';
import { colors, fontConfig, GradientView } from '@zonofi/seller-design-system';
import { RecordPaymentForms } from '@zonofi/seller-payment-stack';
import {
  InputKeyboardType,
  onlyDigits,
  SELLER_NATIVE_APP_ROUTES,
  Strings,
} from '@zonofi/zono-money-helpers';
import { ManualPaymentInfoCard } from '@zonofi/seller-payment-stack';
import { FloatingLabelInput } from '@zonofi/zono-money-design-system';
import { useAppSelector } from '@zonofi/seller-utilities';
import { getAmountToPay, updateAmountToPay } from '@zonofi/seller-rtk-store';
import { useDispatch } from 'react-redux';
import { BackHandler, ScrollView, StyleSheet, Text } from 'react-native';
import { heightPercentageToDPBoundsViewPort as hvp } from '@zonofi/shared';

export const ManualPaymentScreen: React.FC<
  PaymentStackNavProps<'ManualPaymentScreen'>
> = ({ navigation }) => {
  const dispatch = useDispatch();
  const navigate = () => {
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.PAYMENTSTACK, {
      screen: SELLER_NATIVE_APP_ROUTES.PAYMENT_RECEIPT_SCREEN,
    });
  };
  React.useEffect(() => {
    BackHandler.addEventListener('hardwareBackPress', hardwareBackPress);
    return () => {
      BackHandler.removeEventListener('hardwareBackPress', hardwareBackPress);
    };
  }, []);
  const hardwareBackPress = () => {
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.CUSTOMERSTACK, {
      screen: SELLER_NATIVE_APP_ROUTES.CUSTOMER_PROFILE_SCREEN,
    });
    return true;
  };
  const amountToPay = useAppSelector(getAmountToPay);
  return (
    <GradientView style={{ flex: 1 }}>
      <ScrollView>
        <ManualPaymentInfoCard />
        <Text style={styles.regularText}>{Strings.AMOUNT}</Text>
        <FloatingLabelInput
          label={Strings.ENTER_AMOUNT}
          initialValue={amountToPay.toString()}
          validationRules={[onlyDigits]}
          keyboardType={InputKeyboardType.NUMBER}
          onChangeText={(value) => {
            const parsedAmount = parseFloat(value);
            if (!isNaN(parsedAmount)) {
              dispatch(updateAmountToPay(parsedAmount));
            }
          }}
        />
        {/* <View style={{ flex: 1 }}> */}
        <Text style={styles.regularText}>{Strings.MODE_OF_PAYMENT}</Text>
        <RecordPaymentForms navigate={navigate} manual={true} />
        {/* </View> */}
      </ScrollView>
    </GradientView>
  );
};

const styles = StyleSheet.create({
  regularText: {
    ...fontConfig.default.regular,
    fontSize: 18,
    color: colors.white.color,
    paddingVertical: hvp(5),
  },
});
