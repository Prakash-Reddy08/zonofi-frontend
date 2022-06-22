import { PaymentStackNavProps } from '../../../navigation';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  Button,
  colors,
  GradientView,
} from '@zonofi/field-collection-design-system';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { fontConfig } from '@zonofi/design-system';
import { Strings } from '@zonofi/helpers';
import { ManualPaymentInfoForm } from '@zonofi/field-collection-payment-stack';

export const ManualPaymentScreen: React.FC<
  PaymentStackNavProps<'ManualPaymentScreen'>
> = () => {
  return (
    <GradientView>
      <ScrollView>
        <View style={styles.card}>
          <Text style={styles.amount}>
            {Strings.AMOUNT_RUPPES.replace('X', '5,000')}
          </Text>
          <Text style={styles.enteredAmount}>{Strings.ENTERED_AMOUNT}</Text>
        </View>
        <ManualPaymentInfoForm />
        <Button
          text={Strings.COLLECT_PAYMENT}
          variant="gradient"
          style={styles.button}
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
