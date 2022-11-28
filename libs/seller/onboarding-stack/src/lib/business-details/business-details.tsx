import { Button, Z_SVGS } from '@zonofi/seller-design-system';
import {
  colors,
  FloatingLabelInput,
  fontConfig,
  heightPercentageToDPBoundsViewPort as hvp,
  panNumberValidate,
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
export interface BusinessDetailsProps {
  currentStep: number;
  setCurrentStep: (step: number) => void;
}

export const BusinessDetails: React.FC<BusinessDetailsProps> = ({
  currentStep,
  setCurrentStep,
}) => {
  const [panNumber, setPanNumber] = useState('');
  const [isValid, setIsValid] = useState(false);

  return (
    <View style={styles.container}>
      <View>
        <View style={styles.headingContainer}>
          <Text style={styles.header}>{Strings.PANCARD_HEADER}</Text>
          <Text style={styles.subheader}>{Strings.PANCARD_SUB_HEADER}</Text>
        </View>
        <Text style={styles.stepsText}>{Strings.PANCARD_NUMBER}</Text>
        <FloatingLabelInput
          initialValue={panNumber}
          label={Strings.PANCARD_NUMBER_PLACEHOLDER}
          validationRules={[valueRequired, panNumberValidate]}
          onChangeText={(text) => setPanNumber(text)}
          onValidate={(isValid, text) => setIsValid(isValid)}
          cursorHidden={false}
        />
        <Text style={styles.stepsText}>{Strings.PANCARD_UPLOAD}</Text>
        <Button
          //@ts-ignore
          Icon={<Z_SVGS.Upload height={13} width={18} />}
          text={Strings.UPLOAD_PAN}
          variant="plain"
          style={{
            backgroundColor: colors.onyx.color,
            borderRadius: 4,
            paddingVertical: hp(1),
            width: wp(50),
          }}
          textStyle={{
            fontSize: 12,
            lineHeight: 15,
            ...fontConfig.default.semiBold,
            color: colors.white.color,
          }}
          outerStyle={{ marginVertical: hp(1) }}
        />
      </View>
      <Button
        variant={isValid ? 'gradient' : 'plain'}
        text={Strings.CONTINUE}
        disabled={!isValid}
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
});

export default BusinessDetails;
