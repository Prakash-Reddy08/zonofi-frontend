import React from 'react';

import { StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
import { IconType } from 'react-native-easy-icon/src/Icon';
import LinearGradient from 'react-native-linear-gradient';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface RoundedGradientIconProps {
  iconDetails: {
    iconName: string;
    iconType: IconType;
    iconColor: string;
    iconSize: number;
  };
  colors: string[];
}

export const RoundedGradientIcon: React.FC<RoundedGradientIconProps> = ({
  iconDetails,
  colors,
}) => {
  return (
    <LinearGradient colors={colors} style={styles.container}>
      <Icon
        name={iconDetails.iconName}
        type={iconDetails.iconType}
        color={iconDetails.iconColor}
        size={iconDetails.iconSize}
      />
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    width: wp(14),
    height: wp(14),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: wp(14) / 2,
  },
});
