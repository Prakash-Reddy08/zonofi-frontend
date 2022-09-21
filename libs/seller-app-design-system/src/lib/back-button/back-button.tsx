/* eslint-disable-next-line */
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '../colors/colors';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import Icon from 'react-native-easy-icon';

export interface BackButtonProps {}

export const BackButton: React.FC<BackButtonProps> = () => {
  return (
    <View style={styles.container}>
      <Icon
        name={'md-arrow-back-circle-outline'}
        type={'ionicon'}
        size={22}
        style={styles.icon}
      ></Icon>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: hp(3.5),
    width: hp(3.5),
    borderRadius: hp(3.5) / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.darkGunmetal.color2,
    borderColor: colors.chalestonGreen.color2,
    borderWidth: 1,
  },
  icon: {
    color: colors.white.color,
  },
});

export default BackButton;
