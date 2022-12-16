import { colors, fontConfig, Z_SVGS } from '@zonofi/seller-design-system';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import {
  ClaimAddInfo,
  CustomerAddInfo,
  EntityType,
  InvoiceAddInfo,
  LedgerAddInfo,
  OrderAddInfo,
  PaymentAddInfo,
  SettlementAddInfo,
} from '@zonofi/seller-rtk-store';
import {
  ClaimStatus,
  ClaimsVariants,
  getFormattedAmount,
  getFormattedDate,
  OrderStatus,
  OrderVariants,
} from '@zonofi/seller-utilities';
import {
  Avatar,
  heightPercentageToDPBoundsViewPort as hvp,
  shift,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import { Strings } from '@zonofi/zono-money-helpers';
import _ from 'lodash';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { useLinkTo } from '@react-navigation/native';

/* eslint-disable-next-line */
export interface NotificationItemProps {
  navigate: (stack: string, screen: string, params: any) => void;
  dateTime: string;
  type: string;
  read: boolean;
  info:
    | PaymentAddInfo
    | OrderAddInfo
    | CustomerAddInfo
    | InvoiceAddInfo
    | LedgerAddInfo
    | SettlementAddInfo
    | ClaimAddInfo;
}

export const NotificationItem: React.FC<NotificationItemProps> = ({
  dateTime,
  type,
  read,
  info,
  navigate,
}) => {
  const linkTo = useLinkTo();
  const IconList = {
    payment: read ? <Z_SVGS.PaymentFeed /> : <Z_SVGS.PaymentFeedGrey />,
    order: read ? <Z_SVGS.OrderFeed /> : <Z_SVGS.OrderFeedGrey />,
    claim: read ? <Z_SVGS.ClaimFeed /> : <Z_SVGS.ClaimFeedGrey />,
    ledger: read ? <Z_SVGS.LedgerFeed /> : <Z_SVGS.LedgerFeedGrey />,
    invoice: read ? <Z_SVGS.InvoiceFeed /> : <Z_SVGS.InvoiceFeedGrey />,
    settlement: read ? (
      <Z_SVGS.SettlementFeed />
    ) : (
      <Z_SVGS.SettlementFeedGrey />
    ),
  };
  const navigateTo = (type: string) => {
    const conditionalNavigation = shift(
      {
        [EntityType.Payment]: getPaymentFeed,
        [EntityType.Order]: getOrderFeed,
        [EntityType.Claim]: getClaimFeed,
        [EntityType.Settlement]: getSettlementFeed,
        [EntityType.Ledger]: getLedgerFeed,
        default: null,
      },
      'default'
    );
    conditionalNavigation(type);
    // switch (type) {
    //   case EntityType.Payment:
    //     return getPaymentFeed();
    //   case EntityType.Order:
    //     return getOrderFeed();
    //   case EntityType.Settlement:
    //     return getSettlementFeed();
    //   case EntityType.Claim:
    //     return getClaimFeed();
    //   case EntityType.Ledger:
    //     return getLedgerFeed();
    //   default:
    //     return null;
    // }
  };
  const getPaymentFeed = () => {
    const addInfo = info as PaymentAddInfo;
    addInfo?.clientInfo?.buyer?.name
      ? navigate(
          SELLER_NATIVE_APP_ROUTES.PAYMENTSTACK,
          SELLER_NATIVE_APP_ROUTES.PAYMENT_DETAILS_SCREEN,
          { paymentId: addInfo.id, fromNotifications: true }
        )
      : null;
  };

  const getOrderFeed = () => {
    const addInfo = info as OrderAddInfo;
    navigate(
      SELLER_NATIVE_APP_ROUTES.HOMESTACK,
      SELLER_NATIVE_APP_ROUTES.ORDERS_SCREEN,
      { id: addInfo?.channelId, orderId: addInfo?.orderId }
    );
  };
  const getLedgerFeed = () => {
    const addInfo = info as LedgerAddInfo;
    // navigate(
    //   SELLER_NATIVE_APP_ROUTES.HOMESTACK,
    //   SELLER_NATIVE_APP_ROUTES.LEDGER_SCREEN,
    //   {
    //     id: addInfo?.partyWorkspaceId,
    //     partyType: addInfo?.partyType,
    //     date: dateTime,
    //   }
    // );
  };
  const getSettlementFeed = () => {
    // navigate(
    //   SELLER_NATIVE_APP_ROUTES.HOMESTACK,
    //   SELLER_NATIVE_APP_ROUTES.SETTLEMENT_SCREEN,
    //   {}
    // );
  };
  const getClaimFeed = () => {
    const addInfo = info as ClaimAddInfo;
    navigate(
      SELLER_NATIVE_APP_ROUTES.HOMESTACK,
      SELLER_NATIVE_APP_ROUTES.CLAIMS_SCREEN,
      {
        claimId: addInfo?.claimId,
        inviteId: addInfo?.inviteId,
        workspaceId: addInfo?.principalWorkspaceId,
      }
    );
  };

  const getIcon = (type: string) => {
    switch (type) {
      case EntityType.Payment:
        return IconList.payment;
      case EntityType.Order:
        return IconList.order;
      case EntityType.Claim:
        return IconList.claim;
      case EntityType.Ledger:
        return IconList.ledger;
      case EntityType.Invoice:
        return IconList.invoice;
      case EntityType.Settlement:
        return IconList.settlement;
      default:
        return IconList.settlement;
    }
  };

  const getOrderVariant = (type: string) => {
    switch (type) {
      case OrderStatus.CREATED:
      case OrderStatus.ADDING_ITEMS:
      case OrderStatus.ARRANGING_PAYMENT:
      case OrderStatus.PAYMENT_AUTHORIZED:
        return OrderVariants.ACTIVE;
      case OrderStatus.MODIFYING:
        return OrderVariants.MODIFIED;
      case OrderStatus.WAITING_FOR_CONFIRMATION:
        return OrderVariants.WAITING;
      case OrderStatus.CANCELLED:
        return OrderVariants.CANCEL;
      case OrderStatus.CONFIRMED:
        return OrderVariants.CONFIRMED;
      case OrderStatus.BILLED:
        return OrderVariants.BILLED;
      default:
        return '';
    }
  };
  const getClaimType = (type: string) => {
    switch (type) {
      case ClaimStatus.INITIATED:
        return ClaimsVariants.INITIATED;
      case ClaimStatus.DRAFT:
        return ClaimsVariants.DRAFT;
      case ClaimStatus.SUBMITTED:
        return ClaimsVariants.SUBMITTED;
      case ClaimStatus.ABI_APPROVED:
        return ClaimsVariants.ABI_APPROVED;
      case ClaimStatus.ABI_REJECTED:
        return ClaimsVariants.ABI_REJECTED;
      case ClaimStatus.FT_APPROVED:
        return ClaimsVariants.FT_APPROVED;
      case ClaimStatus.FT_REJECTED:
        return ClaimsVariants.FT_REJECTED;
      case ClaimStatus.CREDIT_NOTE_GEN:
        return ClaimsVariants.CREDIT_NOTE_GEN;
      case ClaimStatus.RE_FINAILIZED:
        return ClaimsVariants.RE_FINAILIZED;
      default:
        return '';
    }
  };

  const getDescription = (type: string) => {
    switch (type) {
      case EntityType.Payment: {
        const addInfo = info as PaymentAddInfo;
        console.warn(addInfo, type);
        return `Payment received from ${_.startCase(
          _.toLower(addInfo?.clientInfo?.buyer?.name)
        )} ${addInfo?.paymentRefCode}`;
      }
      case EntityType.Order: {
        const addInfo = info as OrderAddInfo;
        return `Order #${addInfo?.erpOrderNumber} - ${_.startCase(
          _.toLower(getOrderVariant(addInfo?.status))
        )}`;
      }
      case EntityType.Claim: {
        const addInfo = info as ClaimAddInfo;
        return `Claim #${addInfo?.claimCode} - ${_.startCase(
          _.toLower(getClaimType(addInfo?.status))
        )} Generated`;
      }
      case EntityType.Ledger: {
        const addInfo = info as LedgerAddInfo;
        return `New Ledger Transactions Uploaded`;
      }
      case EntityType.Invoice: {
        const addInfo = info as InvoiceAddInfo;
        return `New ${addInfo?.total} Invoice Records Uploaded`;
      }
      case EntityType.Customer: {
        const addInfo = info as InvoiceAddInfo;
        return `New ${addInfo?.total} Customer Records Uploaded`;
      }
      case EntityType.Settlement: {
        const addInfo = info as SettlementAddInfo;
        return `Settlement Initiated #${addInfo.settlementUtr}`;
      }
      default:
        return '';
    }
  };

  const getPaymentCollectedDetails = () => {
    const addInfo = info as PaymentAddInfo;
    return (
      type === EntityType.Payment &&
      addInfo?.memberInfo?.name && (
        <View style={{ flexDirection: 'row' }}>
          <Avatar size={15} title={addInfo?.memberInfo?.name} />
          <Text style={styles.regularTextWhite}>
            {Strings.COLLECTED_BY.replace('X', addInfo?.memberInfo?.name)}
          </Text>
        </View>
      )
    );
  };

  const getAmountCollected = () => {
    const addInfo = info as PaymentAddInfo;
    return (
      type === EntityType.Payment &&
      addInfo?.amountPaid && (
        <Text style={styles.regularText20}>
          {getFormattedAmount(addInfo?.amountPaid)}
        </Text>
      )
    );
  };
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => {
        navigateTo(type);
      }}
    >
      <View style={styles.leftContainer}>
        <Text style={styles.regularText}>
          {getFormattedDate(dateTime, 'date-time-dot-separated')}
        </Text>
        <Text style={styles.boldText} numberOfLines={2} ellipsizeMode="tail">
          {getDescription(type)}
        </Text>
        {getPaymentCollectedDetails()}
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
        {getAmountCollected()}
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
    fontSize: 20 * 0.77,
    color: colors.white.color,
  },
});

export default NotificationItem;
