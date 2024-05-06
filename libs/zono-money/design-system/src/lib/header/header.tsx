import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { colors } from '../colors/colors';
import { fontConfig } from '../fonts/fonts';
import BackButton from '../back-button/back-button';
import EStyleSheet from 'react-native-extended-stylesheet';

/* eslint-disable-next-line */
export interface HeaderProps {
  title?: string;
  headerLeft?: React.ReactNode;
  headerRight?: React.ReactNode | string;
  navigation?: any;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  headerLeft,
  headerRight,
  navigation,
}) => {
  return (
    <LinearGradient
      colors={[
        colors.headerGradient.firstColor,
        colors.headerGradient.secondColor,
      ]}
      style={{
        width: wp('100%'),
        height: hp('12%'),
        justifyContent: 'space-between',
        paddingTop: hp('5%'),
        flexDirection: 'row',
        alignItems: 'center',
      }}
    >
      <TouchableOpacity style={styles.leftSide}>{headerLeft}</TouchableOpacity>
      <View style={styles.titleContainer}>
        <Text style={styles.titleText}>
          {title && title.toLocaleUpperCase()}
        </Text>
      </View>
      <TouchableOpacity style={styles.rightSide}>
        {headerRight}
      </TouchableOpacity>
    </LinearGradient>
  );
};

export default Header;

const styles = EStyleSheet.create({
  leftSide: {
    flexDirection: 'row',
    minWidth: wp('30%'),
    paddingLeft: wp(3),
    justifyContent: 'flex-start',
  },
  rightSide: {
    flexDirection: 'row',
    Width: wp('30%'),
    justifyContent: 'flex-end',
    paddingLeft: wp(3.5),
  },
  titleContainer: { justifyContent: 'center' },
  titleText: {
    color: colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    letterSpacing: 2,
    fontSize: 14,
    textAlign: 'center',
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
});
