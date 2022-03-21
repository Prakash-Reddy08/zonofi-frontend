import {
  ZlabelInput,
  fontConfig,
  colors,
  FloatingLabelInput,
  Button,
  ButtonVariants,
} from '@zonofi/design-system';
import { Strings } from '@zonofi/helpers';
import React, { useState } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  valueRequired,
  UPIValidate
} from '@zonofi/helpers';

/* eslint-disable-next-line */
export interface UpiFormProps {}

// eslint-disable-next-line no-empty-pattern
export const UpiForm: React.FC<UpiFormProps> = ({}) => {
  const [isValidUPI, setIsValidUPI] = useState(false);
  const [upiValue, setUPIValue] = useState('');
  return (
    <View>
      <Text style={styles.headingStyle}>{Strings.ENTER_YOUR_UPI}</Text>
      <View style={styles.inputContainer}>
        <FloatingLabelInput
          mode={'flat'}
          label={Strings.ENTER_YOUR_UPI}
          initialValue={''}
          outlineColor={colors.darkGreyBorderColor.color}
          validationRules={[valueRequired, UPIValidate]}
          placeholder={Strings.UPI_PLACE_HOLDER}
          labelStyle={{ color: colors.labelColor.grey, fontSize: 14 }}
          onValidate={(isValid) => {
            setIsValidUPI(isValid);
          }}
          onUnmaskedText={(value) => {
            setUPIValue(value);
          }}
        />
      </View>
      <View style={styles.buttonContainer}>
        <Button
          variant={ButtonVariants.gradient_filled_action}
          text={Strings.PROCEED_ADD_BANK_BUTOON}
          onPress={() => isValidUPI && console.log('UPI')}
          gradientColors={
            !isValidUPI
              ? [
                  colors.blackLinearGradient.firstcolor,
                  colors.blackLinearGradient.secondcolor,
                ]
              : [
                  colors.teritiaryButtonBackgroundColor.firstcolor,
                  colors.teritiaryButtonBackgroundColor.secondcolor,
                ]
          }
        />
      </View>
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
  inputContainer: {
    marginVertical: hp('1%'),
  },
  buttonContainer: {
    marginTop: hp('30%'),
    marginBottom: hp('1%'),
  },
});

export default UpiForm;
