import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { colors as designColors } from '../colors/colors';
import { fontConfig } from '../fonts/fonts';
/* eslint-disable-next-line */
export interface HeaderProps {
  title?: string;
  headerLeft?: React.ReactNode;
  headerRight?: React.ReactNode;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  headerLeft,
  headerRight,
}) => {
  return (
    <LinearGradient
      colors={[
        designColors.headerGradient.firstColor,
        designColors.headerGradient.secondColor,
      ]}
      style={{
        flex: 1,
        width: wp('100%'),
        height: hp('12%'),
        justifyContent: 'space-between',
        marginBottom: hp('2%'),
        paddingTop: hp('5%'),
        flexDirection: 'row',
        alignItems: 'center',
      }}
    >
      <TouchableOpacity style={styles.side}>{headerLeft}</TouchableOpacity>
      <View style={styles.titleContainer}>
        <Text style={styles.titleText}>
          {title && title.toLocaleUpperCase()}
        </Text>
      </View>
      <TouchableOpacity style={styles.side}>{headerRight}</TouchableOpacity>
    </LinearGradient>
  );
};

export default Header;

const styles = StyleSheet.create({
  side: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: wp('30%'),
  },
  titleContainer: { justifyContent: 'center' },
  titleText: {
    color: designColors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    letterSpacing: 2,
    fontSize: 14,
    textAlign: 'center',
  },
});
