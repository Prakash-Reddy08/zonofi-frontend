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
  Strings,
  useAppSelector,
} from '@zonofi/helpers';
import { FloatingLabelInput, fontConfig } from '@zonofi/design-system';
import { getSelectedCustomerInfo, store } from '@zonofi/store';

export const PaymentInputScreen: React.FC<
  PaymentStackNavProps<'PaymentInputScreen'>
> = ({ route, navigation }) => {
  const [amount, setAmount] = React.useState('');
  const customerInfo = getSelectedCustomerInfo(store.getState());
  return (
    <GradientView style={styles.container}>
      <View>
        <View style={styles.infoCardContainer}>
          <IconInfoCard
            header={Strings.AMOUNT_RUPPES.replace(
              'X',
              customerInfo
                ? customerInfo.outStandingBalance.toLocaleString()
                : '0'
            )}
            subheader={Strings.TOTAL_OUTSTANDING}
            iconName="document-text-outline"
            iconType="ionicon"
            containerStyle={[styles.infoCard, styles.marginR10]}
          />
          <IconInfoCard
            header={Strings.AMOUNT_RUPPES.replace(
              'X',
              customerInfo ? customerInfo.overdueAmount.toLocaleString() : '0'
            )}
            headerColor={colors.frenchRaspberry.color}
            subheader={Strings.OVER_DUE}
            iconName="document-text-outline"
            iconType="ionicon"
            containerStyle={styles.infoCard}
          />
        </View>
        <View style={styles.inputContianer}>
          <Text style={styles.enterAmount}>{Strings.ENTER_THE_AMOUNT}</Text>

          <FloatingLabelInput
            mode="flat"
            label={Strings.AMOUNT}
            prefixText={Strings.RUPEE_SIGN}
            initialValue={amount}
            outlineColor={colors.chineseBlack.color}
            validationRules={[]}
            keyboardType={InputKeyboardType.PHONE}
            onChangeText={(text) => {
              setAmount(text);
            }}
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
  infoCardContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  infoCard: {
    backgroundColor: colors.charlestonGrey.color,
    paddingVertical: hp(2),
    paddingHorizontal: wp(3),
    borderRadius: 10,
    flex: 1,
    justifyContent: 'space-between',
  },
  marginR10: { marginRight: wp(2) },
  inputContianer: { marginTop: hp(7) },
  enterAmount: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 16,
    color: colors.white.color,
    marginBottom: hp(3),
    marginLeft: wp(1),
  },
});
