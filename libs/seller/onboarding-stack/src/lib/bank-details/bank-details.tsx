import { Button } from '@zonofi/seller-design-system';
import {
  bankAccountNumberValidate,
  bankIFSCValidate,
  colors,
  FloatingLabelInput,
  fontConfig,
  heightPercentageToDPBoundsViewPort as hvp,
  InputKeyboardType,
  Strings,
  valueRequired,
} from '@zonofi/shared';
import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface BankDetailsProps {
  currentStep: number;
  setCurrentStep: (step: number) => void;
  navigate: () => void;
}

export const BankDetails: React.FC<BankDetailsProps> = ({
  currentStep,
  setCurrentStep,
  navigate,
}) => {
  const [bankAccount, setBankAccount] = useState('');
  const [ifsc, setIfsc] = useState('');
  const [isBankAccountValid, setIsBankAccountValid] = useState(false);
  const [isIfscValid, setIsIfscValid] = useState(false);

  return (
    <View style={styles.container}>
      <View>
        <View style={styles.headingContainer}>
          <Text style={styles.header}>{Strings.BANK_HEADER}</Text>
          <Text style={styles.subheader}>{Strings.BANK_SUB_HEADER}</Text>
        </View>
        <Text style={styles.stepsText}>{Strings.BANK_ACCOUNT_NUMBER_STEP}</Text>
        <FloatingLabelInput
          initialValue={bankAccount}
          label={Strings.BANK_ACCOUNT_NUMBER}
          validationRules={[valueRequired, bankAccountNumberValidate]}
          onChangeText={(text) => setBankAccount(text)}
          onValidate={(isValid, text) => setIsBankAccountValid(isValid)}
          cursorHidden={false}
          keyboardType={InputKeyboardType.NUMBER}
          maxLength={18}
        />
        <Text style={styles.stepsText}>{Strings.BANK_IFSC_CODE}</Text>
        <FloatingLabelInput
          initialValue={ifsc}
          label={Strings.IFSC_CODE}
          validationRules={[valueRequired, bankIFSCValidate]}
          onChangeText={(text) => setIfsc(text)}
          onValidate={(isValid, text) => setIsIfscValid(isValid)}
          cursorHidden={false}
          maxLength={11}
        />
        <Text style={styles.find} onPress={navigate}>
          {Strings.FIND_IFSC}
        </Text>
      </View>
      <Button
        variant={isBankAccountValid && isIfscValid ? 'gradient' : 'plain'}
        text={Strings.CONTINUE}
        disabled={!(isBankAccountValid && isIfscValid)}
        onPress={() => setCurrentStep(currentStep + 1)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: wp(3),
    flex: 1,
    justifyContent: 'space-between',
  },
  headingContainer: {
    paddingVertical: hp(2),
  },
  header: {
    ...fontConfig.default.regular,
    fontSize: 18,
    color: colors.white.color,
    lineHeight: 21,
  },
  subheader: {
    ...fontConfig.default.regular,
    fontSize: 12,
    color: colors.manatee.color,
    lineHeight: 30,
  },
  stepsText: {
    ...fontConfig.default.regular,
    fontSize: 16,
    color: colors.white.color,
    lineHeight: 21,
    marginTop: hvp(30),
  },
  find: {
    ...fontConfig.default.condensedSemiBold,
    fontSize: 12,
    color: colors.paleCyan.color,
    textAlign: 'right',
  },
});

export default BankDetails;
