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
  StyleProp,
  TextStyle,
} from 'react-native';
import { colors } from '../colors/colors';
import { fontConfig } from '../fonts/fonts';
import _ from 'lodash';

/* eslint-disable-next-line */
export interface ListItemProps {
  mainInfo: string;
  amount: string;
  due: string;
  extra: string | Number;
  mainInfoStyle?: StyleProp<TextStyle>;
  dueStyle?: StyleProp<TextStyle>;
  amountStyle?: StyleProp<TextStyle>;
  extraStyle?: StyleProp<TextStyle>;
  id: string;
  navigateToListItem: (id: string) => void;
}

export const ListItem: React.FC<ListItemProps> = ({
  mainInfo,
  amount,
  due,
  extra,
  mainInfoStyle,
  amountStyle,
  dueStyle,
  extraStyle,
  id,
  navigateToListItem,
}) => {
  return (
    <>
      <TouchableOpacity
        onPress={() => navigateToListItem(id)}
        style={styles.itemStyle}
      >
        <View>
          <Text style={[styles.mainInfoStyle, mainInfoStyle]}>{mainInfo}</Text>
          <Text style={[styles.dueStyle, dueStyle]}>{due}</Text>
        </View>
        <View>
          <Text style={[styles.amountStyle, amountStyle]}>{amount}</Text>
          <Text style={[styles.extraStyle, extraStyle]}>{extra}</Text>
        </View>
      </TouchableOpacity>
      <View style={styles.HDivider} />
    </>
  );
};

const styles = StyleSheet.create({
  itemStyle: {
    flexDirection: 'row',
    paddingVertical: hp('1%'),
    justifyContent: 'space-between',
  },
  mainInfoStyle: {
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
  },
  extraStyle: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    fontSize: 14,
    color: colors.zonoWhite.opacity60,
    textAlign: 'right',
  },
  HDivider: {
    backgroundColor: colors.zonoWhite.opacity5,
    width: '100%',
    marginVertical: hp('1%'),
    height: 1,
  },
});

export default ListItem;
