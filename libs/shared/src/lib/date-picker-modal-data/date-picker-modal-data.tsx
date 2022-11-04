import { colors } from '@zonofi/seller-design-system';
import { fontConfig } from '@zonofi/seller-design-system';
import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface DatePickerModalDataProps {
  text: string;
  size?: number;
  onPress: () => void;
  displayArrow?: boolean;
  selected?: boolean;
}

export const DatePickerModalData: React.FC<DatePickerModalDataProps> = ({
  text,
  size = 25,
  onPress,
  displayArrow = false,
  selected = false,
}) => {
  return (
    <TouchableOpacity style={styles.subContainer} onPress={onPress}>
      <Text style={styles.text}>{text}</Text>
      {displayArrow ? (
        <Icon
          type={'entypo'}
          name={'chevron-right'}
          color={colors.white.color}
          size={30}
        />
      ) : selected ? (
        <Icon
          type="material"
          name="check-circle"
          color={colors.jade.secondary}
          size={size}
        />
      ) : (
        <Icon
          type="material"
          name="circle"
          color={colors.chineseBlack.secondary}
          size={size}
        />
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  subContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: wp(8),
    marginVertical: hp(3),
  },
  text: {
    ...fontConfig.default.regular,
    fontSize: 18,
    color: colors.white.color,
  },
  downArrow: { alignItems: 'flex-end', width: wp(56) },
  iconContainer: {
    borderStyle: 'solid',
    borderColor: colors.darkGunmetal.primary,
    borderWidth: 1,
    backgroundColor: colors.chineseBlack.color,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
