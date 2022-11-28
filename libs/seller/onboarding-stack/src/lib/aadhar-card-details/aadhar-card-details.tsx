import { Button } from '@zonofi/seller-design-system';
import {
  aadharNumberValidate,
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
export interface AadharCardDetailsProps {
  // currentStep: number;
  // setCurrentStep: (step: number) => void;
  navigate: () => void;
}

export const AadharCardDetails: React.FC<AadharCardDetailsProps> = ({
  // currentStep,
  // setCurrentStep,
  navigate,
}) => {
  const [aadhar, setAadharNumber] = useState('');
  const [isValid, setIsValid] = useState(false);
  const MASK = '9999 9999 9999 9999';
  return (
    <View style={styles.container}>
      <View>
        <View style={styles.headingContainer}>
          <Text style={styles.header}>{Strings.AADHARCARD_HEADER}</Text>
          <Text style={styles.subheader}>{Strings.AADHARCARD_SUB_HEADER}</Text>
        </View>
        <Text style={styles.stepsText}>{Strings.AADHARCARD_NUMBER}</Text>
        <FloatingLabelInput
          initialValue={aadhar}
          label={Strings.AADHARCARD_NUMBER_PLACEHOLDER}
          validationRules={[valueRequired, aadharNumberValidate]}
          onChangeText={(text) => setAadharNumber(text)}
          onValidate={(isValid, text) => setIsValid(isValid)}
          cursorHidden={false}
          keyboardType={InputKeyboardType.NUMBER}
          maxLength={12}
        />
      </View>
      <Button
        variant={isValid ? 'gradient' : 'plain'}
        text={Strings.CONTINUE}
        disabled={!isValid}
        onPress={navigate}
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
});
export default AadharCardDetails;
