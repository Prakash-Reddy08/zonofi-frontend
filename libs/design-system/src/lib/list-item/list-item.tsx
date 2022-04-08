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
import ShimmerPlaceHolder from '../shimmer-place-holder/shimmer-place-holder';
import { isWeb } from '@zonofi/helpers';
import { SVGS } from '../assets';

/* eslint-disable-next-line */

export interface ListItemProps {
  canView?: boolean;
  mainInfo: string | undefined;
  amount: string;
  due: string | undefined;
  extra: any;
  mainInfoStyle?: StyleProp<TextStyle>;
  dueStyle?: StyleProp<TextStyle>;
  amountStyle?: StyleProp<TextStyle>;
  extraStyle?: StyleProp<TextStyle>;
  id: string;
  triggerFunction: (id: string) => void;
  tag?: {
    color: string;
    text: string;
  };
  extraIsZcoin?: boolean;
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
  triggerFunction,
  tag,
  extraIsZcoin = false,
}) => {
  return (
    <>
      <TouchableOpacity
        onPress={() => {
          triggerFunction(id);
        }}
        style={styles.itemStyle}
      >
        <View>
          <ShimmerPlaceHolder
            visible={canView}
            shimmerStyle={{
              borderRadius: 10,
              height: hp('1%'),
              marginBottom: hp(1),
              width: wp('15%'),
            }}
          >
            <Text style={[styles.mainInfoStyle, mainInfoStyle]}>
              {mainInfo}
            </Text>
          </ShimmerPlaceHolder>
          <ShimmerPlaceHolder
            visible={canView}
            shimmerStyle={{
              borderRadius: 10,
              height: hp('1%'),
              marginBottom: hp(1),
              width: wp('25%'),
            }}
          >
            <View style={{ flexDirection: 'row' }}>
              <Text style={[styles.dueStyle, dueStyle]}>{due}</Text>
              {!_.isUndefined(tag) && (
                <View
                  style={[
                    {
                      backgroundColor: tag.color,
                      paddingHorizontal: wp(3),
                    },
                    styles.tagStyle,
                  ]}
                >
                  <Text style={styles.tagTextStyle}>{tag.text}</Text>
                </View>
              )}
            </View>
          </ShimmerPlaceHolder>
        </View>
        <View>
          <ShimmerPlaceHolder
            visible={canView}
            shimmerStyle={{
              borderRadius: 10,
              height: hp('1%'),
              marginBottom: hp(1),
              width: wp('15%'),
            }}
          >
            <Text style={[styles.amountStyle, amountStyle]}>{amount}</Text>
          </ShimmerPlaceHolder>
          <ShimmerPlaceHolder
            visible={canView}
            shimmerStyle={{
              borderRadius: 10,
              height: hp('1%'),
              marginBottom: hp(1),
              width: wp('10%'),
              alignSelf: 'flex-end',
            }}
          >
            {extraIsZcoin ? (
              <View style={styles.coinAlignmentStyle}>
                {isWeb() ? (
                  // eslint-disable-next-line jsx-a11y/alt-text
                  <img
                    src={SVGS.ZonoCoin}
                    height={16}
                    style={{ marginRight: wp('0.5') }}
                  />
                ) : (
                  <SVGS.ZonoCoin />
                )}
                <Text style={[styles.extraStyle, extraStyle]}>{extra}</Text>
              </View>
            ) : (
              <Text style={[styles.extraStyle, extraStyle]}>{extra}</Text>
            )}
          </ShimmerPlaceHolder>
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
  tagStyle: {
    borderRadius: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tagTextStyle: {
    color: colors.zonoWhite.color,
    fontSize: 11,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    lineHeight: 14,
  },
  coinAlignmentStyle: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
});

export default ListItem;
