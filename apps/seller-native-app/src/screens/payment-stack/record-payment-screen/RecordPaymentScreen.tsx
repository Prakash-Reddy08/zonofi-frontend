import { PaymentStackNavProps } from '../../../navigation';
import React from 'react';
import { colors, fontConfig, GradientView } from '@zonofi/seller-design-system';
import {
  CustomerInfoCard,
  InvoiceSettlementList,
  OutstandingCard,
  RecordPaymentButton,
} from '@zonofi/seller-payment-stack';
import { StyleSheet, Text, View } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { FloatingLabelInput } from '@zonofi/zono-money-design-system';
import { Strings } from '@zonofi/seller-utilities';
import { InputKeyboardType, onlyDigits } from '@zonofi/zono-money-helpers';

export const RecordPaymentScreen: React.FC<
  PaymentStackNavProps<'RecordPaymentScreen'>
> = ({ navigation }) => {
  return (
    <GradientView>
      <CustomerInfoCard />
      <OutstandingCard />
      <View style={styles.container}>
        <Text style={styles.regularText}>{Strings.AMOUNT}</Text>
        <FloatingLabelInput
          label={Strings.ENTER_AMOUNT}
          initialValue={''}
          validationRules={[onlyDigits]}
          keyboardType={InputKeyboardType.NUMBER}
        />
      </View>
      <InvoiceSettlementList />
      <RecordPaymentButton amount={1} navigate={() => {}} />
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
