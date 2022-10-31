import { colors, fontConfig, Z_SVGS } from '@zonofi/seller-design-system';
import { getFormattedAmount, getFormattedDate } from '@zonofi/seller-utilities';
import {
  Avatar,
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import { Strings } from '@zonofi/zono-money-helpers';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface NotificationItemProps {
  dateTime: string;
  type: string;
  read: boolean;
  info: any;
}

export const NotificationItem: React.FC<NotificationItemProps> = ({
  dateTime,
  type,
  read,
  info,
}) => {
  const IconList = {
    payment: !read ? <Z_SVGS.PaymentFeed /> : <Z_SVGS.PaymentFeedGrey />,
    order: !read ? <Z_SVGS.OrderFeed /> : <Z_SVGS.OrderFeedGrey />,
    claim: !read ? <Z_SVGS.ClaimFeed /> : <Z_SVGS.ClaimFeedGrey />,
    ledger: !read ? <Z_SVGS.LedgerFeed /> : <Z_SVGS.LedgerFeedGrey />,
    invoice: !read ? <Z_SVGS.InvoiceFeed /> : <Z_SVGS.InvoiceFeedGrey />,
    settlement: !read ? (
      <Z_SVGS.SettlementFeed />
    ) : (
      <Z_SVGS.SettlementFeedGrey />
    ),
  };
  const getIcon = (type: string) => {
    switch (type) {
      case 'payment':
        return IconList.payment;
      case 'order':
        return IconList.order;
      case 'claim':
        return IconList.claim;
      case 'ledger':
        return IconList.ledger;
      case 'invoice':
        return IconList.invoice;
      case 'settlement':
        return IconList.settlement;
      default:
        return null;
    }
  };

  const getDescription = (type: string) => {
    switch (type) {
      case 'payment':
        return `Payment received from ${info.recievedFrom} ${info.paymentId}`;
      case 'order':
        return `Order ${info.orderId} Received a New order`;
      case 'ledger':
        return `${info.by} New Ledger transactions uploaded`;
      default:
        return '';
    }
  };

  return (
    <TouchableOpacity style={styles.container}>
      <View style={styles.leftContainer}>
        <Text style={styles.regularText}>
          {getFormattedDate(dateTime, 'date-time-dot-separated')}
        </Text>
        <Text style={styles.boldText} numberOfLines={2} ellipsizeMode="tail">
          {getDescription(type)}
        </Text>
        {info.collectedBy && (
          <View style={{ flexDirection: 'row' }}>
            <Avatar size={15} title={info.collectedBy} />
            <Text style={styles.regularTextWhite}>
              {Strings.COLLECTED_BY.replace('X', info.collectedBy)}
            </Text>
          </View>
        )}
      </View>
      <View
        style={[
          styles.rightContainer,
          read && {
            borderLeftColor: colors.maximumBlue.color,
            borderLeftWidth: 2,
          },
        ]}
      >
        {getIcon(type)}
        {info.amount && (
          <Text style={styles.regularText20}>
            {getFormattedAmount(info.amount)}
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.gunMetal.opacity50,
    borderRadius: 6,
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    marginVertical: hvp(5),
  },
  leftContainer: {
    paddingHorizontal: wvp(12),
    width: wvp(290),
  },
  regularText: {
    ...fontConfig.default.regular,
    fontSize: 12,
    color: colors.manatee.color,
  },
  boldText: {
    ...fontConfig.default.medium,
    fontSize: 14,
    color: colors.white.color,
  },
  regularTextWhite: {
    ...fontConfig.default.regular,
    fontSize: 12,
    color: colors.white.color,
    paddingLeft: wvp(2),
  },
  rightContainer: {
    paddingHorizontal: wvp(12),
    paddingVertical: hvp(12),
    backgroundColor: colors.gunMetal.color,
    alignItems: 'center',
    justifyContent: 'center',
    width: wvp(90),
    borderTopRightRadius: 6,
    borderBottomRightRadius: 6,
  },
  regularText20: {
    ...fontConfig.default.regular,
    fontSize: 20,
    color: colors.white.color,
  },
});

export default NotificationItem;
