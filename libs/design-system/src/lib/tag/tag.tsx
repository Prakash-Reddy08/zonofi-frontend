import React from 'react';
import { View, Text, ColorValue, StyleSheet } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { colors } from '../colors/colors';
import { fontConfig } from '../fonts/fonts';

/* eslint-disable-next-line */
export interface TagProps {
  color: ColorValue;
  text: string;
}

export const Tag: React.FC<TagProps> = ({ color, text }) => {
  return (
    <View
      style={[
        {
          backgroundColor: color,
          paddingHorizontal: wp(3),
        },
        styles.tagStyle,
      ]}
    >
      <Text style={styles.textStyle}>{text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  tagStyle: {
    borderRadius: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textStyle: {
    color: colors.zonoWhite.color,
    fontSize: 11,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    lineHeight: 14,
  },
});

export default Tag;
