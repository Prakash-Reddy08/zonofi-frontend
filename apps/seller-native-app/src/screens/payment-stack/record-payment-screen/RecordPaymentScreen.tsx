import { PaymentStackNavProps } from '../../../navigation';
import React from 'react';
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
import { Strings } from '@zonofi/zono-money-helpers';
import { InputKeyboardType, onlyDigits } from '@zonofi/zono-money-helpers';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { RecordPaymentBottomModalSheet } from '@zonofi/seller-payment-stack';
import { useAppSelector } from '@zonofi/seller-utilities';
import { getAmountToPay } from '@zonofi/seller-rtk-store';

export const RecordPaymentScreen: React.FC<
  PaymentStackNavProps<'RecordPaymentScreen'>
> = () => {
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const amountToPay = useAppSelector(getAmountToPay);
  const presentModal = React.useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);
  const [amount, setAmount] = React.useState(0);

  React.useEffect(() => {
    setAmount(amount);
  }, [amountToPay]);

  return (
    <GradientView>
      <CustomerInfoCard />
      <OutstandingCard />
      <View style={styles.container}>
        <Text style={styles.regularText}>{Strings.AMOUNT}</Text>
        <FloatingLabelInput
          label={''}
          initialValue={amountToPay.toString()}
          validationRules={[onlyDigits]}
          keyboardType={InputKeyboardType.NUMBER}
        />
      </View>
      <InvoiceSettlementList amountToPay={amount} />
      <View style={styles.buttonContainer}>
        <Button
          variant={'gradient'}
          text={Strings.NEXT}
          onPress={presentModal}
        />
      </View>
      <RecordPaymentBottomModalSheet
        ref={bottomSheetModalRef}
        navigate={() => {}}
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
