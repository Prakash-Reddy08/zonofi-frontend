import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { PaymentStackNavProps } from '../../../navigation';
import {
  Button,
  colors,
  GradientView,
  IconInfoCard,
} from '@zonofi/field-collection-design-system';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {
  currencyFormat,
  FIELD_COLLECTION_ROUTES,
  InputKeyboardType,
  onlyDigits,
  Strings,
  useAppSelector,
} from '@zonofi/helpers';
import { FloatingLabelInput, fontConfig } from '@zonofi/design-system';
import { getSelectedCustomerInfo, store } from '@zonofi/store';
import { InvoiceInfoIconCardGroup } from '@zonofi/field-collection-payment-stack';

export const PaymentInputScreen: React.FC<
  PaymentStackNavProps<'PaymentInputScreen'>
> = ({ route, navigation }) => {
  const [amount, setAmount] = React.useState('');
  return (
    <GradientView style={styles.container}>
      <View>
        <InvoiceInfoIconCardGroup />
        <View style={styles.inputContianer}>
          <Text style={styles.enterAmount}>{Strings.ENTER_THE_AMOUNT}</Text>

          <FloatingLabelInput
            mode="flat"
            label={Strings.AMOUNT}
            prefixText={Strings.RUPEE_SIGN}
            initialValue={amount}
            outlineColor={colors.chineseBlack.color}
            validationRules={[onlyDigits]}
            keyboardType={InputKeyboardType.PHONE}
            onChangeText={(text) => {
              setAmount(text);
            }}
            cursorHidden={false}
          />
        </View>
      </View>

      <Button
        text={Strings.CONTINUE}
        variant="gradient"
        onPress={() => {
          navigation.navigate(FIELD_COLLECTION_ROUTES.PAYMENTSTACK, {
            screen: FIELD_COLLECTION_ROUTES.INVOICE_SETTLEMENT_SCREEN,
            params: { amount: amount },
          });
        }}
      />
    </GradientView>
  );
};

const styles = StyleSheet.create({
  container: { justifyContent: 'space-between' },
  inputContianer: { marginTop: hp(7) },
  enterAmount: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 16,
    color: colors.white.color,
    marginBottom: hp(3),
    marginLeft: wp(1),
  },
});
