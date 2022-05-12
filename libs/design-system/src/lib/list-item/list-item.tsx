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
import Tag from '../tag/tag';

/* eslint-disable-next-line */

export enum ListItemVariant {
  threeRow = 'threeRow',
}

export interface ListItemProps {
  canView?: boolean;
  mainInfo: string | undefined;
  amount: string;
  due: string | undefined;
  extra: any;
  thirdRowLeft?: string;
  thirdRowRight?: string;
  mainInfoStyle?: StyleProp<TextStyle>;
  dueStyle?: StyleProp<TextStyle>;
  amountStyle?: StyleProp<TextStyle>;
  extraStyle?: StyleProp<TextStyle>;
  thirdRowLeftStyle?: StyleProp<TextStyle>;
  thirdRowRightStyle?: StyleProp<TextStyle>;
  id: string;
  triggerFunction: (id: string) => void;
  tag?: {
    color: string;
    text: string;
  };
  extraIsZcoin?: boolean;
  variant?: 'threeRow';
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
  thirdRowLeft,
  thirdRowLeftStyle,
  thirdRowRight,
  thirdRowRightStyle,
  variant,
}) => {
  return (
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
          <View style={styles.row}>
            <Text style={[styles.mainInfoStyle, mainInfoStyle]}>
              {mainInfo}
            </Text>
            {!_.isUndefined(tag) && <Tag color={tag.color} text={tag.text} />}
          </View>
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
          <Text style={[styles.dueStyle, dueStyle]}>{due}</Text>
        </ShimmerPlaceHolder>
        {variant === ListItemVariant.threeRow && (
          <ShimmerPlaceHolder
            visible={canView}
            shimmerStyle={{
              borderRadius: 10,
              height: hp('1%'),
              marginBottom: hp(1),
              width: wp('25%'),
            }}
          >
            <Text style={[styles.thirdLeftStyle, thirdRowLeftStyle]}>
              {thirdRowLeft}
            </Text>
          </ShimmerPlaceHolder>
        )}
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
          {/* {extraIsZcoin ? (
            <View style={styles.coinAlignmentStyle}> */}
              {/* {!_.isUndefined(amountTag) && (
                <Text
                  style={[
                    styles.extraStyle,
                    extraStyle,
                    styles.totalAmountStyle,
                  ]}
                >
                  {amountTag}
                  {totalAmount}
                </Text>
              )} */}
              {/* {isWeb() ? (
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
          )} */}
        </ShimmerPlaceHolder>
        {variant === ListItemVariant.threeRow && (
          <ShimmerPlaceHolder
            visible={canView}
            shimmerStyle={{
              borderRadius: 10,
              height: hp('1%'),
              marginBottom: hp(1),
              width: wp('25%'),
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
            <Text style={[styles.thirdRightStyle, thirdRowRightStyle]}>
              {thirdRowRight}
            </Text>
          </ShimmerPlaceHolder>
        )}
      </View>
    </TouchableOpacity>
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
  thirdLeftStyle: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    fontSize: 14,
    color: colors.zonoGrey.color2,
    paddingRight: wp('2%'),
  },
  thirdRightStyle: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    fontSize: 14,
    color: colors.zonoWhite.color,
    textAlign: 'right',
  },
  coinAlignmentStyle: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  row: { flexDirection: 'row' },
  totalAmountStyle: { fontSize: 13, paddingRight: hp(1) },
});

export default ListItem;
