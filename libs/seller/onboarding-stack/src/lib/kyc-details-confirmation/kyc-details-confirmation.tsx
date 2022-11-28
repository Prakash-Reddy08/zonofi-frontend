import { Button } from '@zonofi/seller-design-system';
import {
  colors,
  fontConfig,
  heightPercentageToDPBoundsViewPort as hvp,
  Strings,
} from '@zonofi/shared';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import KycDetailsConfirmationField from '../kyc-details-confirmation-field/kyc-details-confirmation-field';

/* eslint-disable-next-line */
export interface KycDetailsConfirmationProps {
  currentStep: number;
  setCurrentStep: (step: number) => void;
}

export const KycDetailsConfirmation: React.FC<KycDetailsConfirmationProps> = ({
  currentStep,
  setCurrentStep,
}) => {
  return (
    <View style={styles.container}>
      <View>
        <View style={styles.headingContainer}>
          <Text style={styles.header}>{Strings.CONFIRM_DETAILS_TEXT}</Text>
          <Text style={styles.subheader}>{Strings.CONFIRM_DETAILS_TEXT}</Text>
        </View>
        <KycDetailsConfirmationField
          setCurrent={setCurrentStep}
          heading={Strings.PANCARD_NUMBER_PLACEHOLDER}
          value="236928748"
          step={0}
        />
        <KycDetailsConfirmationField
          setCurrent={setCurrentStep}
          heading={Strings.AADHARCARD_NUMBER_PLACEHOLDER}
          value="236928748"
          step={1}
        />
        <KycDetailsConfirmationField
          setCurrent={setCurrentStep}
          heading={Strings.BANK_ACCOUNT_NUMBER}
          value="236928748"
          step={2}
        />
        <KycDetailsConfirmationField
          setCurrent={setCurrentStep}
          heading={Strings.IFSC_CODE}
          value="236928748"
          step={2}
        />
      </View>
      <Button variant="gradient" text={Strings.SUBMIT} />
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

export default KycDetailsConfirmation;
