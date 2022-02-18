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
  date: string;
  amount: string;
  due: string;
  zcoins: string;
  dateStyle?: StyleProp<TextStyle>;
  dueStyle?: StyleProp<TextStyle>;
  amountStyle?: StyleProp<TextStyle>;
  zcoinsStyle?: StyleProp<TextStyle>;
}

export const ListItem: React.FC<ListItemProps> = ({
  date,
  amount,
  due,
  zcoins,
  dateStyle,
  amountStyle,
  dueStyle,
  zcoinsStyle,
}) => {
  return (
    <>
      <TouchableOpacity>
        <View style={{ flexDirection: 'row', paddingVertical: hp('1%') }}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.dateStyle, dateStyle]}>{date}</Text>
            <Text style={[styles.dueStyle, dueStyle]}>{due}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.amountStyle, amountStyle]}>{amount}</Text>
            <Text style={[styles.zcoinsStyle, zcoinsStyle]}>{zcoins}</Text>
          </View>
        </View>
      </TouchableOpacity>
      <View style={styles.HDivider} />
    </>
  );
};

const styles = StyleSheet.create({
  dateStyle: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    fontSize: 16,
    color: colors.zonoWhite.opacity80,
    paddingRight: wp('2%'),
  },
  dueStyle: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    fontSize: 14,
    color: colors.zonoGrey.opacity80,
    paddingRight: wp('2%'),
  },
  amountStyle: {
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    fontSize: 16,
    color: colors.zonoWhite.opacity80,
    textAlign: 'right',
    // paddingLeft: wp('2%'),
  },
  zcoinsStyle: {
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
