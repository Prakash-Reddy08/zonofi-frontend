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
        colors.blackLinearGradient.secondcolor,
        colors.blackLinearGradient.firstcolor,
      ]}
      style={styles.container}
    >
      {headerLeft ? (
        <TouchableOpacity>{headerLeft}</TouchableOpacity>
      ) : (
        <BackButton navigation={navigation} />
      )}
      <TouchableOpacity>
        <Text style={styles.fontStyle}>{headerRight}</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  fontStyle: {
    fontSize: 14,
    fontFamily: fontConfig.default.circularStdMedium.fontFamily,
    fontWeight: fontConfig.default.circularStdMedium.fontWeight,
    color: colors.zonoWhite.color,
    alignSelf: 'center',
    paddingLeft: 10,
  },
});
