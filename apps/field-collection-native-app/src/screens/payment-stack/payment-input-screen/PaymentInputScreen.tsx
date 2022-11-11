import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { PaymentStackNavProps } from '../../../navigation';
import {
  Button,
  colors,
  GradientView,
} from '@zonofi/field-collection-design-system';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {
  FIELD_COLLECTION_ROUTES,
  InputKeyboardType,
  minAmountValidate,
  onlyDigits,
  Strings,
  valueRequired,
} from '@zonofi/zono-money-helpers';
import {
  FloatingLabelInput,
  fontConfig,
} from '@zonofi/zono-money-design-system';
import { InvoiceInfoIconCardGroup } from '@zonofi/field-collection-payment-stack';
import {
  getSelectedCustomerInfo,
  store,
  updateAmountPaid,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { useDispatch } from 'react-redux';

export const PaymentInputScreen: React.FC<
  PaymentStackNavProps<'PaymentInputScreen'>
> = ({ route, navigation }) => {
  const customerInfo = useAppSelector(getSelectedCustomerInfo);

  const [amount, setAmount] = React.useState(
    (customerInfo?.outStandingBalance > 0
      ? customerInfo?.outStandingBalance?.toString()
      : customerInfo?.overdueAmount?.toString()) || '0'
  );
  const [selectedOption, setSelectedOption] = React.useState(
    customerInfo?.outStandingBalance > 0
      ? Strings.TOTAL_OUTSTANDING
      : Strings.OVER_DUE
  );
  const [isValid, setIsValid] = React.useState(true);

  React.useEffect(() => {
    if (selectedOption === Strings.TOTAL_OUTSTANDING) {
      setIsValid(
        customerInfo?.outStandingBalance > 0 && parseFloat(amount) > 0
      );
    } else {
      setIsValid(customerInfo?.overdueAmount > 0 && parseFloat(amount) > 0);
    }
  }, [selectedOption]);

  const dispatch = useDispatch();
  return (
    <GradientView style={styles.container}>
      <View>
        <InvoiceInfoIconCardGroup
          setAmount={setAmount}
          pressable={true}
          selectedOption={selectedOption}
          setSelectedOption={setSelectedOption}
        />
        <View style={styles.inputContianer}>
          <Text style={styles.enterAmount}>{Strings.ENTER_THE_AMOUNT}</Text>
          <FloatingLabelInput
            mode="flat"
            label={Strings.AMOUNT}
            prefixText={Strings.RUPEE_SIGN}
            initialValue={amount}
            outlineColor={colors.chineseBlack.color}
            validationRules={[valueRequired, onlyDigits, minAmountValidate]}
            keyboardType={InputKeyboardType.PHONE}
            onChangeText={(text) => {
              setAmount(text);
              setSelectedOption('');
            }}
            onValidate={(isValid) => {
              setIsValid(isValid);
            }}
            cursorHidden={false}
          />
        </View>
      </View>

      <Button
        text={Strings.CONTINUE}
        variant={isValid ? 'gradient' : 'plain'}
        disabled={!isValid}
        onPress={() => {
          dispatch(updateAmountPaid(parseFloat(amount)));
          //@ts-ignore
          navigation.navigate(FIELD_COLLECTION_ROUTES.PAYMENTSTACK, {
            screen: FIELD_COLLECTION_ROUTES.INVOICE_SETTLEMENT_SCREEN,
            params: { editPayment: route?.params?.editPayment },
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
