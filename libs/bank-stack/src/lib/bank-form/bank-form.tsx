import {
  ZlabelInput,
  FloatingLabelInput,
  colors,
  fontConfig,
} from '@zonofi/design-system';
import { useCreateBankAccountMutation } from '@zonofi/store';
import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface BankFormProps {}

// eslint-disable-next-line no-empty-pattern
export const BankForm: React.FC<BankFormProps> = ({}) => {
  return (
    <View>
      <Text style={styles.headingStyle}>Enter your Bank Details</Text>
      <FloatingLabelInput
        mode={'flat'}
        label={'Bank Account Number'}
        initialValue={''}
        outlineColor={colors.darkGreyBorderColor.color}
        validationRules={[]}
        placeholder="Bank Account Number"
        style={styles.inputStyle}
        labelStyle={{ color: colors.labelColor.grey, fontSize: 14 }}
      />
      <FloatingLabelInput
        mode={'flat'}
        label={'Re-enter Bank Account Number'}
        initialValue={''}
        outlineColor={colors.darkGreyBorderColor.color}
        validationRules={[]}
        placeholder="Re-enter Bank Account Number"
        style={styles.inputStyle}
        labelStyle={{ color: colors.labelColor.grey, fontSize: 14 }}
      />
      <FloatingLabelInput
        mode={'flat'}
        label={'Bank IFSC'}
        initialValue={''}
        outlineColor={colors.darkGreyBorderColor.color}
        validationRules={[]}
        placeholder="Bank IFSC"
        style={styles.inputStyle}
        labelStyle={{ color: colors.labelColor.grey, fontSize: 14 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  headingStyle: {
    fontSize: 20,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: colors.zonoWhite.color,
    paddingVertical: hp('2%'),
  },
  inputStyle: {
    marginVertical: hp('2%'),
  },
});
export default BankForm;
