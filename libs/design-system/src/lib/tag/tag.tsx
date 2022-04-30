import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { colors } from '../colors/colors';
import { fontConfig } from '../fonts/fonts';

/* eslint-disable-next-line */
export interface TagProps {
  color: string;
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
      <Text style={styles.tagTextStyle}>{text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  tagStyle: {
    borderRadius: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tagTextStyle: {
    color: colors.zonoWhite.color,
    fontSize: 10,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    lineHeight: 13,
  },
});

export default Tag;
