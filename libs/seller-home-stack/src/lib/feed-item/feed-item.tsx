import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  AvatarIcon,
  colors,
  fontConfig,
} from '@zonofi/seller-app-design-system';
import _isEmpty from 'lodash/isEmpty';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { AvatarSizeVariants, FeedType, Strings } from '@zonofi/helpers';
import Icon from 'react-native-easy-icon';
import _ from 'lodash';

interface FeedItemProps {
  data: Item;
}

interface Item {
  dateTime: string;
  id: string;
  amount: string;
  collectedBy?: string;
  receivedFrom?: string;
  event?: string;
  isRead: boolean;
}

export const FeedItem: React.FC<FeedItemProps> = ({ data }) => {
  switch (data.event) {
    case FeedType.PAYMENT:
      return getPaymentFeed(data);
    case FeedType.ORDER:
      return getOrderFeed(data);
    // return getOrderFeed(item, item.addInfo as OrderAddInfo);
    case FeedType.CUSTOMER:
    // return getCustomerFeed(item, item.addInfo as CustomerAddInfo);
    case FeedType.INVOICE:
      return getInvoiceFeed(data);
    // return getInvoiceFeed(item, item.addInfo as InvoiceAddInfo);
    default:
      return null;
  }
};
const getPaymentFeed = (data: Item) => {
  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <Text style={styles.datetimeText}>{data.dateTime}</Text>
        <Text
          style={styles.paymentReceived}
        >{`${Strings.PAYMENT_RECEIVED} ${data.receivedFrom}  ${data.id}`}</Text>
        <View style={styles.avatarView}>
          <AvatarIcon
            title={!_.isUndefined(data.collectedBy) ? data.collectedBy : ''}
            variant={AvatarSizeVariants.SMALL}
          />
          <Text
            style={styles.collectedBy}
          >{`${Strings.COLLECTED_BY} ${data.collectedBy}`}</Text>
        </View>
      </View>
      <View
        style={
          data.isRead
            ? styles.right
            : [
                styles.right,
                {
                  borderLeftColor: colors.maximumBlue.color,
                  borderLeftWidth: 2,
                },
              ]
        }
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

const getOrderFeed = (data: Item) => {
  return (
    <View style={styles.container}>
      <View style={[styles.left, { width: wp(45) }]}>
        <Text style={styles.datetimeText}>{data.dateTime}</Text>
        <Text
          style={styles.paymentReceived}
        >{`${Strings.ORDER}  ${data.id} ${Strings.RECEIVED_ORDER}`}</Text>
        <View style={styles.avatarView}>
          <AvatarIcon
            title={!_.isUndefined(data.collectedBy) ? data.collectedBy : ''}
            variant={AvatarSizeVariants.SMALL}
          />
          <Text
            style={styles.collectedBy}
          >{`${Strings.ORDERED_BY} ${data.collectedBy}`}</Text>
        </View>
      </View>
      <View
        style={
          data.isRead
            ? styles.right
            : [
                styles.right,
                {
                  borderLeftColor: colors.maximumBlue.color,
                  borderLeftWidth: 2,
                },
              ]
        }
      >
        <Icon name={'truck'} type={'feather'} style={styles.icon} size={20} />
        <Text style={styles.amount}>{data.amount}</Text>
      </View>
    </View>
  );
};

const getInvoiceFeed = (data: Item) => {
  return (
    <View style={styles.container}>
      <View style={[styles.left, { width: wp(45) }]}>
        <Text style={styles.datetimeText}>{data.dateTime}</Text>
        <Text
          style={styles.paymentReceived}
        >{`${Strings.SETTLEMENT_INITIATED}`}</Text>
        {/* <Text
          style={styles.collectedBy}
        >{`${Strings.ORDERED_BY} ${data.collectedBy}`}</Text> */}
      </View>
      <View
        style={
          data.isRead
            ? styles.right
            : [
                styles.right,
                {
                  borderLeftColor: colors.maximumBlue.color,
                  borderLeftWidth: 2,
                },
              ]
        }
      >
        <Icon
          name={'file-check-outline'}
          type={'material-community'}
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
    width: wp(55),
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
    fontFamily: fontConfig.default.regular.fontFamily,
    color: colors.white.color,
  },
  icon: { color: colors.white.color },
  container: {
    marginHorizontal: wp(1),
    marginVertical: hp(1),
    flexDirection: 'row',
    backgroundColor: colors.gunMetal.color,
    borderRadius: 6,
    justifyContent: 'space-between',
  },
  avatarView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: wp(-1),
    paddingTop: wp(1),
  },
  amount: {
    fontSize: 20,
    fontFamily: fontConfig.default.regular.fontFamily,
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
    fontFamily: fontConfig.default.regular.fontFamily,
    color: colors.manatee.color,
    // lineHeight: 14,
  },
  paymentReceived: {
    fontSize: 14,
    fontFamily: fontConfig.default.medium.fontFamily,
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
