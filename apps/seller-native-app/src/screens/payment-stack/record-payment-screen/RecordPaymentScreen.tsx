import { PaymentStackNavProps } from '../../../navigation';
import React, { useState } from 'react';
import {
  Button,
  colors,
  fontConfig,
  GradientView,
} from '@zonofi/seller-design-system';
import {
  CustomerInfoCard,
  InvoiceSettlementList,
  OutstandingCard,
} from '@zonofi/seller-payment-stack';
import { StyleSheet, Text, View } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { FloatingLabelInput } from '@zonofi/zono-money-design-system';
import { SELLER_NATIVE_APP_ROUTES, Strings } from '@zonofi/zono-money-helpers';
import { InputKeyboardType, onlyDigits } from '@zonofi/zono-money-helpers';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { RecordPaymentBottomModalSheet } from '@zonofi/seller-payment-stack';
import { useAppSelector } from '@zonofi/seller-utilities';
import {
  ErrorVariants,
  getAmountToPay,
  getSelectedInvoicesItems,
  showToast,
  updateAmountToPay,
} from '@zonofi/seller-rtk-store';
import { useDispatch } from 'react-redux';
import _ from 'lodash';

export const RecordPaymentScreen: React.FC<
  PaymentStackNavProps<'RecordPaymentScreen'>
> = ({ navigation }) => {
  const dispatch = useDispatch();
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const amountToPay = useAppSelector(getAmountToPay);
  const presentModal = React.useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);
  const selectedInvoices = useAppSelector(getSelectedInvoicesItems);
  const presentModalCheck = () => {
    if (!_.isEmpty(selectedInvoices)) {
      presentModal();
    } else {
      dispatch(
        showToast({
          responseStatus: 'Please select minimum of one invoice',
          message: 'Select Invoice',
          type: ErrorVariants?.WARNING,
          canDisplay: true,
        })
      );
    }
  };
  const [valid, setvalid] = useState(false);

  const navigate = () => {
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.PAYMENTSTACK, {
      screen: SELLER_NATIVE_APP_ROUTES.PAYMENT_RECEIPT_SCREEN,
    });
  };

  return (
    <GradientView>
      <CustomerInfoCard displayInvoices={false} displayoutStanding={true} />
      <View style={styles.container}>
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
          onValidate={(isValid, text) => {
            setvalid(isValid);
          }}
        />
      </View>
      <InvoiceSettlementList amountToPay={amountToPay} />
      <View style={styles.buttonContainer}>
        <Button
          variant={valid ? 'gradient' : 'plain'}
          text={Strings.NEXT}
          onPress={presentModalCheck}
          disabled={!valid}
        />
      </View>
      <RecordPaymentBottomModalSheet
        ref={bottomSheetModalRef}
        navigate={navigate}
      />
    </GradientView>
  );
};

const styles = StyleSheet.create({
  container: { paddingVertical: hp(1) },
  buttonContainer: { paddingTop: hp(1) },
  regularText: {
    ...fontConfig.default.regular,
    fontSize: 18,
    color: colors.white.color,
  },
});
