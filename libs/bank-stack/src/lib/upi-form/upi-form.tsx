import {
  ZlabelInput,
  fontConfig,
  colors,
  FloatingLabelInput,
} from '@zonofi/design-system';
import React, { useState } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface UpiFormProps {}

// eslint-disable-next-line no-empty-pattern
export const UpiForm: React.FC<UpiFormProps> = ({}) => {
  return (
    <View>
      <Text style={styles.headingStyle}>Enter your UPI Id</Text>
      <FloatingLabelInput
        mode={'flat'}
        label={'Enter your UPI'}
        initialValue={''}
        outlineColor={colors.darkGreyBorderColor.color}
        validationRules={[]}
        placeholder={'yourname@okhdfcbank'}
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

export default UpiForm;
