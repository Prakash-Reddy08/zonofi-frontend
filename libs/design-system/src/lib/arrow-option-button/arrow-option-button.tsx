import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '../colors/colors';
import ZCard from '../zcard/zcard';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { fontConfig } from '../fonts/fonts';

/* eslint-disable-next-line */
export interface ArrowOptionButtonProps {
  // icon: React.ReactChild;
  heading: string;
  description: string;
  triggerNavigation: () => void;
}

// eslint-disable-next-line no-empty-pattern
export const ArrowOptionButton: React.FC<ArrowOptionButtonProps> = ({
  // icon,
  heading,
  description,
  triggerNavigation,
}) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => triggerNavigation()}
    >
      {/* <View>{icon}</View> */}
      <View>
        <Text style={styles.headingStyle}>{heading}</Text>
        <Text style={styles.descStyle}>{description}</Text>
      </View>
      <View style={styles.iconStyle}>
        <Icon
          name="chevron-right-circle"
          color={colors.zonoWhite.color}
          size={24}
        />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.cardBackgrounds.darkgrey70opacity,
    marginVertical: hp('1%'),
    paddingVertical: hp(2),
    paddingHorizontal: wp('6%'),
    borderRadius: 10,
    flexDirection: 'row',
    width: wp(90),
    justifyContent: 'space-between',
  },
  iconStyle: { justifyContent: 'center' },
  headingStyle: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 16,
    color: colors.zonoWhite.color,
  },
  descStyle: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 12,
    color: colors.zonoWhite.opacity80,
  },
});

export default ArrowOptionButton;
