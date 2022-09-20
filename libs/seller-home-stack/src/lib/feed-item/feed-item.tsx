import React, { ReactChild } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '@zonofi/seller-app-design-system';
import checkCircle from '../../../Assets/Circle.svg';
import checkCircleSeleted from '../../../Assets/CircleColor.svg';
import moment from 'moment';
import { useLinkTo } from '@react-navigation/native';
import _isEmpty from 'lodash/isEmpty';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { Strings } from '@zonofi/helpers';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';

interface FeedItemProps {
  data: {
    dateTime: string;
    id: string;
    amount: string;
    collectedBy?: string;
    receivedFrom?: string;
    event?: string;
  };
}

export const FeedItem: React.FC<FeedItemProps> = ({ data }) => {
  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <Text style={styles.datetimeText}>{data.dateTime}</Text>
        <Text
          style={styles.paymentReceived}
        >{`${Strings.PAYMENT_RECEIVED} ${data.receivedFrom}  ${data.id}`}</Text>
        <Text
          style={styles.collectedBy}
        >{`${Strings.COLLECTED_BY} ${data.collectedBy}`}</Text>
      </View>
      <View
        style={[
          styles.right,
          { borderLeftColor: colors.maximumBlue.color, borderLeftWidth: 2 },
        ]}
      >
        <Icon
          name={'coins'}
          type={'font-awesome5'}
          style={styles.icon}
          size={20}
        />
        <Text style={styles.amount}>{data.amount}</Text>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  left: {
    width: wp(60),
    paddingLeft: wp(3),
    paddingVertical: hp(2),
    justifyContent: 'space-between',
  },
  right: {
    backgroundColor: colors.Arsenic.color,
    borderBottomRightRadius: 6,
    borderTopRightRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    width: wp(20),
  },
  collectedBy: {
    fontSize: 12,
    fontFamily: 'Fira Sans, Regular',
    color: colors.white.color,
  },
  icon: { color: colors.white.color },
  container: {
    marginHorizontal: wp(2),
    marginVertical: hp(1.5),
    flexDirection: 'row',
    backgroundColor: colors.gunMetal.color,
    borderRadius: 6,
    justifyContent: 'space-between',
  },
  amount: {
    fontSize: 20,
    fontFamily: 'Fira Sans, Regular',
    color: colors.white.color,
  },
  checkContainer: {
    width: '12%',
    backgroundColor: colors.arsenic.color,
    justifyContent: 'center',
    alignItems: 'center',
    padding: '3%',
    borderBottomLeftRadius: 6,
    borderTopLeftRadius: 6,
  },
  infoContainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: '2%',
    paddingBottom: '2%',
    paddingTop: '2.5%',
    flexDirection: 'row',
    width: '88%',
  },
  datetimeText: {
    fontSize: 12,
    fontFamily: 'Fira Sans',
    color: colors.manatee.color,
    // lineHeight: 14,
  },
  paymentReceived: {
    fontSize: 14,
    fontFamily: 'Fira Sans, Medium',
    color: colors.white.color,
  },
  nameText: {
    fontSize: 14,
    fontFamily: 'Fira Sans',
    color: colors.white.color,
    fontWeight: 'bold',
    lineHeight: 19,
  },
  paymentModeText: {
    fontSize: 10,
    fontFamily: 'Fira Sans',
    // color: Colors.zonoDarkGrey,
    textAlign: 'right',
    lineHeight: 12,
  },
  rupeeSymStyle: {
    fontSize: 15,
    lineHeight: 17,
    textAlignVertical: 'top',
  },
  amountText: {
    fontSize: 18,
    fontFamily: 'Fira Sans',
    color: colors.white.color,
    textAlign: 'right',
    lineHeight: 21,
  },
  selectedHighlight: {
    borderRightColor: colors.maximumBlue.color,
    borderRightWidth: 2,
  },
  tagContainer: {
    borderRadius: 1,
    paddingHorizontal: '2%',
    marginLeft: '2%',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
  },
  tagText: {
    fontFamily: 'Fira Sans',
    fontSize: 9,
    fontWeight: '600',
    color: '#fff',
    letterSpacing: 1.2,
  },
});
