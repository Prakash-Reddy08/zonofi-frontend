import React from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { colors } from '../colors/colors';

/* eslint-disable-next-line */
export interface GradientBorderCardProps {
  firstColor: string;
  secondColor: string;
  borderRadius: number;
  borderWidth: number;
  children: React.ReactNode;
  innerCardStyle: StyleProp<ViewStyle>;
  outerCardStyle?: StyleProp<ViewStyle>;
}

export const GradientBorderCard: React.FC<GradientBorderCardProps> = ({
  firstColor,
  secondColor,
  borderRadius,
  borderWidth,
  children,
  innerCardStyle,
  outerCardStyle,
}) => {
  return (
    <LinearGradient
      colors={[firstColor, secondColor]}
      style={[
        {
          padding: borderWidth,
          borderRadius: borderRadius,
        },
        outerCardStyle,
      ]}
    >
      <View style={[styles.card, innerCardStyle]}>{children}</View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 10,
    backgroundColor: colors.charlestonGrey.color,
    paddingHorizontal: wp(4),
    paddingVertical: hp(2),
  },
});
