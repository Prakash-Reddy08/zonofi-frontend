import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Button,
  StyleProp,
  TextStyle,
} from 'react-native';
import { colors } from '../colors/colors';
import { fontConfig } from '../fonts/fonts';
import _ from 'lodash';

/* eslint-disable-next-line */
export interface ListItemProps {
  leftUpper: string;
  rightUpper: string;
  leftLower: string;
  rightLower: string;
  leftUpperStyle?: StyleProp<TextStyle>;
  leftLowerStyle?: StyleProp<TextStyle>;
  rightUpperStyle?: StyleProp<TextStyle>;
  rightLowerStyle?: StyleProp<TextStyle>;
}

export const ListItem: React.FC<ListItemProps> = ({
  leftUpper,
  rightUpper,
  leftLower,
  rightLower,
  leftUpperStyle,
  rightUpperStyle,
  leftLowerStyle,
  rightLowerStyle,
}) => {
  return (
    <>
      <TouchableOpacity>
        <View style={{ flexDirection: 'row', paddingVertical: hp('1%') }}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.leftUpperStyle, leftUpperStyle]}>
              {leftUpper}
            </Text>
            <Text style={[styles.leftLowerStyle, leftLowerStyle]}>
              {leftLower}
            </Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.rightUpperStyle, rightUpperStyle]}>
              {rightUpper}
            </Text>
            <Text style={[styles.rightLowerStyle, rightLowerStyle]}>
              {rightLower}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
      <View style={styles.HDivider} />
    </>
  );
};

const styles = StyleSheet.create({
  leftUpperStyle: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    fontSize: 16,
    color: colors.zonoWhite.opacity80,
    paddingRight: wp('2%'),
  },
  leftLowerStyle: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    fontSize: 14,
    color: colors.zonoGrey.opacity80,
    paddingRight: wp('2%'),
  },
  rightUpperStyle: {
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    fontSize: 16,
    color: colors.zonoWhite.opacity80,
    textAlign: 'right',
    // paddingLeft: wp('2%'),
  },
  rightLowerStyle: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    fontSize: 14,
    color: colors.zonoWhite.opacity60,
    textAlign: 'right',
    // paddingLeft: wp('2%'),
  },
  HDivider: {
    backgroundColor: colors.zonoWhite.opacity5,
    width: '100%',
    marginVertical: hp('1%'),
    height: 1,
  },
});

export default ListItem;
