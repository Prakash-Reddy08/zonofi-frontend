import { colors, fontConfig } from '@zonofi/design-system';
import { Strings } from '@zonofi/helpers';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface UpiInstructionsProps {}

// eslint-disable-next-line no-empty-pattern
export const UpiInstructions: React.FC<UpiInstructionsProps> = ({}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.headingStyle}>
        {Strings.UPI_INSTRUCTIONS_HEADING}
      </Text>
      <Text style={styles.textStyle}>{Strings.UPI_INSTRUCTIONS_STEP1}</Text>
      <Text style={styles.textStyle}>{Strings.UPI_INSTRUCTIONS_STEP2}</Text>
      <Text style={styles.textStyle}>{Strings.UPI_INSTRUCTIONS_STEP3}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: wp(90),
  },
  headingStyle: {
    ...fontConfig.default.circularStdBold,
    fontSize: 16,
    color: colors.zonoWhite.color,
    paddingVertical: hp(1),
  },
  textStyle: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 14,
    color: colors.zonoWhite.color,
    paddingVertical: hp(1),
  },
});

export default UpiInstructions;
