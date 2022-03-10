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
import Shimmer_PlaceHolder from '../shimmer-place-holder/shimmer-place-holder';
import ShimmerPlaceholder, { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';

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
  invoiceId: string;
  navigateToInvoiceScreen: (invoiceId: string) => void;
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
  invoiceId,
  navigateToInvoiceScreen,
}) => {
  const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient)
  return (
    <>
      <TouchableOpacity
        onPress={() => navigateToInvoiceScreen(invoiceId)}
        style={styles.itemStyle}
      >
        <View>
          {/* <Shimmer_PlaceHolder style={{borderRadius:10,height:hp('1%'),marginBottom:5}} shimmerColors={[colors.containerColor.color,colors.cardBackgrounds.darkgrey70opacity]}> */}
          <ShimmerPlaceholder style={{borderRadius:10,height:hp('1%'),marginBottom:5,width:wp('15%')}} shimmerColors={[colors.containerColor.color,colors.cardBackgrounds.darkgrey70opacity]}>
          <Text style={[styles.dateStyle, dateStyle]}>{date}</Text>
          </ShimmerPlaceholder>
          {/* </Shimmer_PlaceHolder> */}
          {/* <Shimmer_PlaceHolder style={{borderRadius:10,height:hp('1%'),marginBottom:5}}> */}
          <ShimmerPlaceholder style={{borderRadius:10,height:hp('1%'),marginBottom:5,width:wp('25%')}} shimmerColors={[colors.containerColor.color,colors.cardBackgrounds.darkgrey70opacity]}>
          <Text style={[styles.dueStyle, dueStyle]}>{due}</Text>
          </ShimmerPlaceholder>
          {/* </Shimmer_PlaceHolder> */}
        </View>
        <View>
        {/* <Shimmer_PlaceHolder style={{borderRadius:10,height:hp('1%'),marginBottom:5}}> */}
        <ShimmerPlaceholder style={{borderRadius:10,height:hp('1%'),marginBottom:5,width:wp('15%')}} shimmerColors={[colors.containerColor.color,colors.cardBackgrounds.darkgrey70opacity]}>
          <Text style={[styles.amountStyle, amountStyle]}>{amount}</Text>
          </ShimmerPlaceholder>
          {/* </Shimmer_PlaceHolder> */}
          {/* <Shimmer_PlaceHolder style={{borderRadius:10,height:hp('1%'),marginBottom:5}}> */}
          <ShimmerPlaceholder style={{borderRadius:10,height:hp('1%'),marginBottom:5,width:wp('10%')}} shimmerColors={[colors.containerColor.color,colors.cardBackgrounds.darkgrey70opacity]}>
          <Text style={[styles.zcoinsStyle, zcoinsStyle]}>{zcoins}</Text>
          </ShimmerPlaceholder>
          {/* </Shimmer_PlaceHolder> */}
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
  },
  zcoinsStyle: {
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
  subshimmerStyle:{
    borderRadius:6,
    // width:wp('83.5%'),
    height: hp('1%'),
    marginBottom:6
  }
});

export default ListItem;
