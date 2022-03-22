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
import Shimmer_PlaceHolder from '../shimmer-place-holder/shimmer-place-holder';

/* eslint-disable-next-line */

export interface ListItemProps {
  canView?: boolean;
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
  canView,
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
          <Shimmer_PlaceHolder
            shimmerColors={[
              colors.containerColor.color,
              colors.cardBackgrounds.darkgrey70opacity,
            ]}
            visible={canView}
            shimmerStyle={{
              borderRadius: 10,
              height: hp('1%'),
              marginBottom: 5,
              width: wp('15%'),
            }}
          >
            <Text style={[styles.mainInfoStyle, mainInfoStyle]}>{mainInfo}</Text>
          </Shimmer_PlaceHolder>
          <Shimmer_PlaceHolder
            shimmerColors={[
              colors.containerColor.color,
              colors.cardBackgrounds.darkgrey70opacity,
            ]}
            visible={canView}
            shimmerStyle={{
              borderRadius: 10,
              height: hp('1%'),
              marginBottom: 5,
              width: wp('25%'),
            }}
          >
            <Text style={[styles.dueStyle, dueStyle]}>{due}</Text>
          </Shimmer_PlaceHolder>
        </View>
        <View>
          <Shimmer_PlaceHolder
            shimmerColors={[
              colors.containerColor.color,
              colors.cardBackgrounds.darkgrey70opacity,
            ]}
            visible={canView}
            shimmerStyle={{
              borderRadius: 10,
              height: hp('1%'),
              marginBottom: 5,
              width: wp('15%'),
            }}
          >
            <Text style={[styles.amountStyle, amountStyle]}>{amount}</Text>
          </Shimmer_PlaceHolder>
          <Shimmer_PlaceHolder
            shimmerColors={[
              colors.containerColor.color,
              colors.cardBackgrounds.darkgrey70opacity,
            ]}
            visible={canView}
            shimmerStyle={{
              borderRadius: 10,
              height: hp('1%'),
              marginBottom: 5,
              width: wp('10%'),
            }}
          >
            <Text style={[styles.extraStyle, extraStyle]}>{extra}</Text>
          </Shimmer_PlaceHolder>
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
  mainInfoshimmerStyle: {
    borderRadius: 10,
    height: hp('1%'),
    marginBottom: 5,
    width: wp('15%'),
  },
  listShimmerStyle: {
    borderRadius: 10,
    height: hp('1%'),
    marginBottom: 5,
    width: wp('15%'),
  },
  dueShimmerStyle: {
    borderRadius: 10,
    height: hp('1%'),
    marginBottom: 5,
    width: wp('25%'),
  },
  extrahimmerStyle: {
    borderRadius: 10,
    height: hp('1%'),
    marginBottom: 5,
    width: wp('10%'),
  },
});

export default ListItem;
