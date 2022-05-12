import React from 'react';
import {
  StyleProp,
  View,
  ViewStyle,
  StyleSheet,
  ColorValue,
  Text,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import _ from 'lodash';
import { colors } from '../colors/colors';

export enum ProgressBarVariant {
  color_filled = 'color_filled',
  gradient_filled = 'gradient_filled',
}

/* eslint-disable-next-line */
export interface ProgressBarProps {
  variant: 'color_filled' | 'gradient_filled';
  color?: ColorValue;
  gradientColors?: (string | number)[];
  progress: string;
  start?:
    | {
        x: number;
        y: number;
      }
    | undefined;
  end?:
    | {
        x: number;
        y: number;
      }
    | undefined;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  gradientColors,
  progress,
  start,
  end,
  variant,
  color,
}) => {
  switch (variant) {
    case ProgressBarVariant.color_filled: {
      return (
        <View style={styles.solidBarStyle}>
          <View
            style={{
              width: progress,
              height: 4,
              borderRadius: 14,
              backgroundColor: color,
            }}
          />
        </View>
      );
    }
    case ProgressBarVariant.gradient_filled: {
      return (
        <View style={styles.gradientBarStyle}>
          <LinearGradient
            colors={
              !_.isUndefined(gradientColors)
                ? gradientColors
                : [
                    colors.blackLinearGradient.firstcolor,
                    colors.blackLinearGradient.secondcolor,
                  ]
            }
            start={!_.isUndefined(start) ? start : { x: 0, y: 0 }}
            end={!_.isUndefined(end) ? end : { x: 1, y: 1 }}
            style={{ width: progress, height: 7, borderRadius: 14 }}
          />
        </View>
      );
    }
    default: {
      return null;
    }
  }
};

const styles = StyleSheet.create({
  gradientBarStyle: {
    backgroundColor: colors.zonoWhite.opacity10,
    height: 7,
    marginVertical: 15,
    borderRadius: 14,
    width: wp(80),
  },
  solidBarStyle: {
    backgroundColor: colors.zonoWhite.color,
    height: 4,
    marginVertical: 15,
    borderRadius: 14,
    width: wp(11),
    alignItems:'center'
  },
});

export default ProgressBar;
