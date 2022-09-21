/* eslint-disable-next-line */
import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import {
  Strings,
  OrderStatus,
  OrderVariants,
  SellerCardFooter,
  SellerCardBanner,
  OrderGenerationTypeEnum,
  SellerCardVariants,
} from '@zonofi/helpers';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { colors, fontConfig } from '@zonofi/seller-app-design-system';
import Icon from 'react-native-easy-icon';
import _ from 'lodash';
import { OrdersClaimsCard } from '@zonofi/seller-home-stack';
import LinearGradient from 'react-native-linear-gradient';
export interface OrdersCardProps {}

export const Orders: React.FC<OrdersCardProps> = ({}) => {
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
        return;
    }
  };
  // const OrderType = getOrderVariant(order?.status);

  const OrderType = OrderVariants.ACTIVE;

  const getTag = (type: OrderVariants) => {
    switch (type) {
      case OrderVariants.ACTIVE:
      case OrderVariants.MODIFIED:
        return (
          <View
            style={[
              styles.tagContainer,
              { backgroundColor: colors.MunsellGreen.opacity },
            ]}
          >
            <Text style={styles.tagText}>ACTIVE</Text>
          </View>
        );
      case OrderVariants.CANCEL:
        return (
          <View
            style={[
              styles.tagContainer,
              { backgroundColor: colors.venetianRed.color },
            ]}
          >
            <Text style={styles.tagText}>CANCEL</Text>
          </View>
        );
      case OrderVariants.BILLED:
        return (
          <View
            style={[
              styles.tagContainer,
              { backgroundColor: colors.Jade.color },
            ]}
          >
            <Text style={styles.tagText}>BILLED</Text>
          </View>
        );
      case OrderVariants.WAITING:
        return (
          <View
            style={[
              styles.tagContainer,
              { backgroundColor: colors.japaneseIndigo.color },
            ]}
          >
            <Text style={styles.tagText}>WAITING FOR CONFIRMATION</Text>
          </View>
        );
      default:
        return undefined;
    }
  };

  const getRegeneratedTag = (type: string) => {
    switch (type) {
      case OrderGenerationTypeEnum.REALTIME:
        return (
          <View style={[styles.tagContainer, styles.regeneratedTag]}>
            <Text style={styles.tagText}>REGENERATED</Text>
          </View>
        );
      default:
        return undefined;
    }
  };

  const getBannerDetails = (type: OrderVariants) => {
    switch (type) {
      case OrderVariants.ACTIVE:
      case OrderVariants.MODIFIED:
        return {
          variant: SellerCardBanner.SUCCESS,
          textLeft: `TIME LEFT. `,
        };
      // !_.isEmpty(order?.orderConfirmationETA)
      // ?
      // {
      // variant: SellerCardBanner.SUCCESS,
      // textLeft: `TIME LEFT. ${order?.orderConfirmationETA}`,
      // }
      // : undefined;
      default:
        return undefined;
    }
  };

  const getData = (type: OrderVariants) => {
    return [
      {
        heading: 'ORDER DATE',
        value: '',
        // !_.isUndefined(order?.documentDate) &&
        // moment(order?.documentDate).format('DD MMMM, YYYY'),
      },
      type === OrderVariants.CONFIRMED || type === OrderVariants.WAITING
        ? {
            heading: 'CONFIRMED ORDER NO',
            value: '',
            // order?.erpOrderNumber
          }
        : type === OrderVariants.BILLED
        ? {
            heading: 'BILL NO',
            value: '',
            // !_.isEmpty(order?.getBilledOrderLineCountByNumber)
            // ? order?.getBilledOrderLineCountByNumber[0].billingRefNumber
            // : '-',
          }
        : {
            heading: 'OFFER ITEMS',
            value: '',
            // order?.lineCountBySkuType
            // .find((x) => x.skuType === 'OF')
            // .totalLines.toString(),
          },
      type === OrderVariants.CANCEL || type === OrderVariants.MODIFIED
        ? {
            heading: 'MODIFIED ITEMS',
            value: (
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={styles.valueText}>
                  {/* {order?.lineCount?.total} */}
                </Text>
                <Icon
                  type="antdesign"
                  name="arrowright"
                  color={colors.white.color}
                  size={14}
                  style={{ paddingHorizontal: '2%' }}
                />
                <Text style={styles.valueText}>
                  {/* {order?.lineCount?.edited} */}
                </Text>
              </View>
            ),
          }
        : {
            heading: 'SUGGESTED ITEMS',
            value: '',
            // order?.lineCount.total.toString(),
          },
      type === OrderVariants.CANCEL || type === OrderVariants.MODIFIED
        ? {
            heading: 'ALLOCATION ITEMS',
            value: '',
            // value: !_.isUndefined(
            //   order?.lineCountBySkuType.find((x) => x.skuType === 'XM')
            // )
            //   ? `${(
            //       order?.lineCount.opted +
            //         order?.lineCountBySkuType.find((x) => x.skuType === 'XM')
            //           .totalLines ?? 0
            //     ).toString()} (Bought ${order?.lineCount.opted.toString()}, Free ${order?.lineCountBySkuType
            //       .find((x) => x.skuType === 'XM')
            //       .totalLines.toString()})`
            //   : order?.lineCount.opted.toString(),
          }
        : type === OrderVariants.CONFIRMED || type === OrderVariants.WAITING
        ? {
            heading: 'CONFIRMED ITEMS',
            value: '',
            // value: order?.lineCount.edited.toString(),
          }
        : type === OrderVariants.BILLED
        ? {
            heading: 'BILLED ITEMS',
            value: '',
            // value: !_.isEmpty(order.getBilledOrderLineCountByNumber)
            //   ? order.getBilledOrderLineCountByNumber[0].totalLines.toString()
            //   : '-',
          }
        : {
            heading: 'ALLOCATION ITEMS',
            value: '',
            // value: order?.lineCount.opted.toString(),
          },
    ];
  };

  const getFooterVariant = (type: OrderVariants) => {
    switch (type) {
      case OrderVariants.CANCEL:
        return SellerCardFooter.FAILURE;
      default:
        return SellerCardFooter.NORMAL;
    }
  };

  const getFooter = (type: OrderVariants) => {
    switch (type) {
      case OrderVariants.ACTIVE:
        return [
          {
            heading: 'SUGGESTED VALUE',
            value: '',
            // value: `₹ ${order?.totalWithTax}`
          },
        ];
      case OrderVariants.CANCEL:
      case OrderVariants.MODIFIED:
      case OrderVariants.CONFIRMED:
      case OrderVariants.WAITING:
        return [
          {
            heading: 'SUGGESTED VALUE',
            value: '',
            // value: `₹ ${
            //   order?.orderHistory.find(
            //     (x) => x.status === OrderStatus.PAYMENT_AUTHORIZED
            //   )?.totalWithTax
            // }`,
          },
          {
            heading:
              type === OrderVariants.MODIFIED
                ? 'CHANGED ORDER VALUE'
                : 'CONFIRMED ORDER VALUE',
            value: '',
            // value: `₹ ${order?.totalWithTax}`,
            color:
              type === OrderVariants.CANCEL
                ? colors.venetianRed.color
                : colors.MunsellGreen.color,
          },
        ];
      case OrderVariants.BILLED:
        return [
          {
            heading: 'SUGGESTED VALUE',
            value: '',
            // value: `₹ ${
            //   order?.orderHistory.find(
            //     (x) => x.status === OrderStatus.PAYMENT_AUTHORIZED
            //   )?.totalWithTax
            // }`,
          },
          {
            heading: 'CONFIRMED ORDER VALUE',
            value: (
              <View style={styles.billedFooterValue}>
                <View>
                  <Text
                    style={[
                      styles.footerContent,
                      { color: colors.MunsellGreen.color },
                    ]}
                  >
                    {/* {`₹ ${order?.totalWithTax}`} */}
                  </Text>
                </View>
                {/* {!_.isEmpty(order?.getBilledOrderLineCountByNumber) && ( */}
                <LinearGradient
                  colors={[
                    colors.MunsellGreen.opacity29,
                    colors.bandgladeshGreen.opacity29,
                  ]}
                  style={styles.tagContainer}
                >
                  <Text style={styles.billedFooterTagText}>
                    {/* {`NET VALUE ₹ ${order.getBilledOrderLineCountByNumber[0].invoiceAmount}`} */}
                  </Text>
                </LinearGradient>
                {/* )} */}
              </View>
            ),
          },
        ];
      default:
        return [];
    }
  };

  // const getEmptyState = () => {
  //   if (_.isEmpty(sellerWorkspaceId)) {
  //     return true;
  //   } else if (orderState?.isLoading) {
  //     return false;
  //   } else {
  //     return _.isUndefined(orderState.data) || _.isEmpty(orderState.data);
  //   }
  // };

  return (
    <OrdersClaimsCard
      variant={SellerCardVariants.ORDERS}
      // leftTag={getRegeneratedTag(order?.generationType)}
      leftTag={getRegeneratedTag('REALTIME')}
      // orderClaimNumber={order?.refOrderNumber}
      orderClaimNumber={'Order No • 20180-248U23'}
      rightTag={getTag(OrderType)}
      // inlineTag={OrderType !== OrderVariants.WAITING}
      banner={getBannerDetails(OrderType)}
      data={getData(OrderType)}
      footer={getFooter(OrderType)}
      footerVariant={getFooterVariant(OrderType)}
      // isLoading={orderState.isLoading}
      // isEmpty={getEmptyState()}
      // navigateToDetails={() =>
      //   linkTo(
      //     `/admin/channels/app?id=${channelID}&orderId=${order.id}&appId=ORDAPP01&mode=new`
      //   )
      // }
    />
  );
};

const styles = StyleSheet.create({
  tagContainer: {
    borderRadius: 1,
    paddingHorizontal: '2%',
    marginLeft: '2%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tagText: {
    ...fontConfig.default.regular,
    fontSize: 8,
    color: colors.MunsellGreen.color,
    letterSpacing: 1,
  },
  footerContent: {
    ...fontConfig.default.medium,
    fontSize: 14,
    color: colors.white.color,
  },
  regeneratedTag: {
    backgroundColor: colors.venetianRed.color,
    marginVertical: '2%',
    // width: 'fit-content',
  },
  valueText: {
    ...fontConfig.default.medium,
    fontSize: 14,
    color: colors.white.color,
  },
  billedFooterValue: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  billedFooterTagText: {
    ...fontConfig.default.regular,
    fontSize: 9,
    color: colors.mediumSpringGreen.color,
  },
});
