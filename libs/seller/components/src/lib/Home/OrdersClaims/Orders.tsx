import Icon from 'react-native-easy-icon';
import _ from 'lodash';
import moment from 'moment';
import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Card, BannerVariants, CardVariants, FooterVariants } from './Card';
import { useNavigation, useLinkTo } from '@react-navigation/native';
import {
  OrderGenerationTypeEnum,
  OrderStatus,
  OrderVariants,
} from '../types/enum';
import { getAllChannels } from '@zonofi/seller-rtk-store';
import { ALL_ROUTES, ALL_ROUTES_VARIABLES, currencyFormat, getConfigValue } from '@zonofi/shared';
import { useGetConnectedPOD } from '@zonofi/seller-utilities';
import { useNavigate } from 'react-router-dom';

interface OrdersProps {
  latestOrderResponse: any;
  workspaceId: string;
  selectedPrincipal: any;
}

export const Orders: React.FC<OrdersProps> = ({
  latestOrderResponse,
  workspaceId,
  selectedPrincipal,
}) => {
  // const navigation = useNavigation();
  // const linkTo = useLinkTo();
  const isPharma = useGetConnectedPOD() === 'pharmConnect';

  const channelID = getAllChannels()?.find(
    (x) => x?.appId === 'ORDAPP01' && x?.workspaceId === workspaceId
  )?.id;

  const env = getConfigValue('ENV');

  const order = latestOrderResponse?.data
    ? isPharma
      ? latestOrderResponse?.data
      : latestOrderResponse?.data[0]
    : undefined;

  console.log('latestOrder', order);

  const getOrderVariant = (type: string) => {
    switch (type) {
      case OrderStatus.CREATED:
      case OrderStatus.ADDING_ITEMS:
      case OrderStatus.ARRANGING_PAYMENT:
      case OrderStatus.PAYMENT_AUTHORIZED:
      case OrderStatus.SUBMITTED_BY_CUSTOMER:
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
        return OrderVariants.ACTIVE;
    }
  };

  const OrderType = getOrderVariant(order?.status);

  const getTag = (type: OrderVariants) => {
    switch (type) {
      case OrderVariants.ACTIVE:
      case OrderVariants.MODIFIED:
        return (
          <View style={[styles.tagContainer, { backgroundColor: '#00A66D' }]}>
            <Text style={styles.tagText}>ACTIVE</Text>
          </View>
        );
      case OrderVariants.CANCEL:
        return (
          <View style={[styles.tagContainer, { backgroundColor: '#E85B49' }]}>
            <Text style={styles.tagText}>CANCEL</Text>
          </View>
        );
      case OrderVariants.BILLED:
        return (
          <View style={[styles.tagContainer, { backgroundColor: '#00A66D' }]}>
            <Text style={styles.tagText}>BILLED</Text>
          </View>
        );
      case OrderVariants.CONFIRMED:
        return (
          <View style={[styles.tagContainer, { backgroundColor: '#00A66D' }]}>
            <Text style={styles.tagText}>CONFIRMED</Text>
          </View>
        );
      case OrderVariants.WAITING:
        return (
          <View
            style={[
              styles.tagContainer,
              {
                backgroundColor: '#1E4253',
                marginTop: 2,
                paddingHorizontal: '3%',
              },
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
        return !_.isEmpty(order?.orderConfirmationETA)
          ? {
              variant: BannerVariants.SUCCESS,
              textLeft: `TIME LEFT. ${order?.orderConfirmationETA}`,
            }
          : undefined;
      default:
        return undefined;
    }
  };

  // const getData = (type: OrderStatus) => {
  //   switch (type) {
  //     case ['PaymentAuthorized', 'Approved', 'WaitingForCNF'].includes(type): {
  //       return [
  //         { heading: 'Order Number', value: order?.orderNumber },
  //         { heading: 'ERP order number', value: order?.erpOrderNumber },
  //         { heading: 'Ordered date ', value: order?.erpOrderDate },
  //         {
  //           heading: 'Schemes applied for number of items',
  //           value: order?.schemesApplied,
  //         },
  //       ];
  //     }
  //     case type === 'Confirmed': {
  //       return [
  //         { heading: 'ERP order number', value: order?.erpOrderNumber },
  //         { heading: 'Ordered date ', value: order?.erpOrderDate },
  //         {
  //           heading: 'Total Items',
  //           value: order?.totalItems,
  //         },
  //         {
  //           heading: 'Confirmed Items',
  //           value: order?.confirmedItems,
  //         },
  //       ];
  //     }
  //     case ['Billed', 'Dispatched', 'Delivered'].includes(type): {
  //       return [
  //         { heading: 'ERP order number', value: order?.erpOrderNumber },
  //         { heading: 'Ordered date ', value: order?.erpOrderDate },
  //         {
  //           heading: 'Confirmed Items',
  //           value: order?.confirmedItems,
  //         },
  //         { heading: 'Invoice number ', value: order?.invoiceNumber },
  //       ];
  //     }
  //     case ['Cancelled', 'SubmittedBySales'].includes(type): {
  //       return [
  //         type === 'Cancelled'
  //           ? { heading: 'ERP order number', value: order?.erpOrderNumber }
  //           : { heading: 'Order Number', value: order?.orderNumber },
  //         { heading: 'Ordered date ', value: order?.erpOrderDate },
  //         {
  //           heading: 'Total Items',
  //           value: order?.totalItems,
  //         },
  //         type === 'Cancelled'
  //           ? { heading: 'Ordered value  ', value: order?.orderValue }
  //           : { heading: 'Ordered value  ', value: order?.orderValue },
  //       ];
  //     }
  //     case type === 'SubmittedBySales': {
  //       return [
  //         { heading: 'Order Number', value: order?.erpOrderNumber },
  //         { heading: 'Ordered date ', value: order?.erpOrderDate },
  //         {
  //           heading: 'Total Items',
  //           value: order?.totalItems,
  //         },
  //         {
  //           heading: 'Total savings (if any discount)  ',
  //           value: order?.totalSavings,
  //         },
  //       ];
  //     }
  //   }
  // };

  const getData = (type: OrderVariants) => {
    return [
      {
        heading: 'Order Date',
        value:
          !_.isUndefined(order?.documentDate) &&
          moment(order?.documentDate).format('DD MMM, YYYY'),
      },
      type === OrderVariants.CONFIRMED || type === OrderVariants.WAITING
        ? { heading: 'ERP Order Number', value: order?.erpOrderNumber }
        : type === OrderVariants.BILLED
        ? {
            heading: 'BILL NO',
            value: !_.isEmpty(order?.getBilledOrderLineCountByNumber)
              ? order?.getBilledOrderLineCountByNumber[0].billingRefNumber
              : '-',
          }
        : {
            heading: 'OFFER ITEMS',
            value:
              order?.lineCountBySkuType
                ?.find((x) => x.skuType === 'OF')
                ?.totalLines?.toString() ?? '0',
          },
      type === OrderVariants.CANCEL || type === OrderVariants.MODIFIED
        ? {
            heading: 'MODIFIED ITEMS',
            value: (
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={styles.valueText}>{order?.lineCount?.total}</Text>
                <Icon
                  type="antdesign"
                  name="arrowright"
                  color={'#FFFFFF'}
                  size={14}
                  style={{ paddingHorizontal: '2%' }}
                />
                <Text style={styles.valueText}>{order?.lineCount?.edited}</Text>
              </View>
            ),
          }
        : {
            heading: 'ORDERED ITEMS',
            value: order?.lineCount?.total?.toString(),
          },
      type === OrderVariants.CANCEL || type === OrderVariants.MODIFIED
        ? {
            heading: 'ALLOCATION ITEMS',
            value: !_.isUndefined(
              order?.lineCountBySkuType.find((x) => x.skuType === 'XM')
            )
              ? `${(
                  order?.lineCount?.opted +
                    order?.lineCountBySkuType?.find((x) => x.skuType === 'XM')
                      .totalLines ?? '0'
                ).toString()} (Bought ${order?.lineCount.opted.toString()}, Free ${
                  order?.lineCountBySkuType
                    .find((x) => x.skuType === 'XM')
                    .totalLines?.toString() ?? '0'
                })`
              : order?.lineCount?.opted?.toString(),
          }
        : type === OrderVariants.CONFIRMED || type === OrderVariants.WAITING
        ? {
            heading: 'Total Items',
            value: order?.lineCount.edited.toString(),
          }
        : type === OrderVariants.BILLED
        ? {
            heading: 'BILLED ITEMS',
            value: !_.isEmpty(order.getBilledOrderLineCountByNumber)
              ? order?.getBilledOrderLineCountByNumber[0]?.totalLines.toString() ??
                '0'
              : '-',
          }
        : {
            heading: 'ALLOCATION ITEMS',
            value: order?.lineCount?.opted.toString(),
          },
    ];
  };

  const getFooterVariant = (type: OrderVariants) => {
    switch (type) {
      case OrderVariants.CANCEL:
        return FooterVariants.FAILURE;
      default:
        return FooterVariants.NORMAL;
    }
  };

  const getFooter = (type: OrderVariants) => {
    console.log('type47', type);
    switch (type) {
      case OrderVariants.ACTIVE:
        return [
          {
            heading: 'ORDERED VALUE',
            value: currencyFormat.format(Number(order?.totalWithTax)),
          },
        ];
      case OrderVariants.CANCEL:
      case OrderVariants.CONFIRMED:
        return [
          {
            heading: 'ORDERED VALUE',
            value: currencyFormat.format(
              Number(
                order?.orderHistory?.find(
                  (x) => x.status === OrderStatus.PAYMENT_AUTHORIZED
                )?.totalWithTax
              )
            ),
          },
          {
            heading:
              type === OrderVariants.CONFIRMED
                ? 'CHANGED ORDER VALUE'
                : 'CONFIRMED ORDER VALUE',
            value: currencyFormat.format(Number(order?.totalWithTax)),
            color: type === OrderVariants.CANCEL ? '#E85B49' : '#00C17F',
          },
        ];
      case OrderVariants.BILLED:
      case OrderVariants.MODIFIED:
        return [
          {
            heading: 'SUGGESTED VALUE',
            value: currencyFormat.format(
              Number(
                order?.orderHistory?.find(
                  (x) => x.status === OrderStatus.PAYMENT_AUTHORIZED
                )?.totalWithTax
              )
            ),
          },
          {
            heading: 'CONFIRMED ORDER VALUE',
            value: (
              <View style={styles.billedFooterValue}>
                <View>
                  <Text style={[styles.footerContent, { color: '#00C17F' }]}>
                    {`${currencyFormat.format(Number(order?.totalWithTax))}`}
                  </Text>
                </View>
                {!_.isEmpty(order?.getBilledOrderLineCountByNumber) && (
                  <LinearGradient
                    colors={['#00C17F4A', '#00764E4A']}
                    style={styles.tagContainer}
                  >
                    <Text style={styles.billedFooterTagText}>
                      {`NET VALUE ${currencyFormat.format(
                        Number(
                          order?.getBilledOrderLineCountByNumber[0]
                            ?.invoiceAmount
                        )
                      )}`}
                    </Text>
                  </LinearGradient>
                )}
              </View>
            ),
          },
        ];
      default:
        return [];
    }
  };

  const getEmptyState = () => {
    if (_.isEmpty(selectedPrincipal?.principalWorkspaceId)) {
      return true;
    } else if (latestOrderResponse?.isLoading) {
      return false;
    }
    //@ts-ignore
    else if (latestOrderResponse?.data?.error) {
      return true;
    } else {
      return (
        _.isUndefined(latestOrderResponse?.data) ||
        _.isEmpty(latestOrderResponse?.data)
      );
    }
  };
  const NewAppPrincipalIds: string[] = getConfigValue(
    'NEW_COMMERCE_APP_PIDs'
  )?.split(',');
  const navigate = useNavigate();

  return (
    <Card
      variant={CardVariants.ORDERS}
      leftTag={getRegeneratedTag(order?.generationType)}
      orderClaimNumber={order?.refOrderNumber}
      rightTag={getTag(OrderType)}
      inlineTag={OrderType !== OrderVariants.WAITING}
      banner={getBannerDetails(OrderType)}
      data={getData(order?.status)}
      footer={getFooter(OrderType)}
      footerVariant={getFooterVariant(OrderType)}
      isLoading={latestOrderResponse?.isLoading}
      isEmpty={getEmptyState()}
      navigateToDetails={() =>
        {}
        // !isPharma
        //   ? 
        //   navigate( ALL_ROUTES_VARIABLES.COMMERCE_BASE_ROUTE(selectedPrincipal.spaceName) + `/orders/${order.id}?id=${channelID}&appId=ORDAPP01&mode=new`)
        //   : navigate( ALL_ROUTES_VARIABLES.COMMERCE_BASE_ROUTE(selectedPrincipal.spaceName) + `/orders/${order.id}`)
      }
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
    fontFamily: 'Fira Sans',
    fontSize: 9,
    fontWeight: '600',
    color: '#fff',
    letterSpacing: 0.8,
    lineHeight: 12,
  },
  footerContent: {
    fontFamily: 'Fira Sans, Medium',
    fontWeight: 'bold',
    fontSize: 14,
    color: '#FFFFFF',
  },
  regeneratedTag: {
    backgroundColor: '#E85B49',
    marginVertical: '2%',
    width: 'fit-content',
  },
  valueText: {
    fontFamily: 'Fira Sans, Medium',
    fontWeight: 'bold',
    fontSize: 14,
    color: '#FFFFFF',
  },
  billedFooterValue: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  billedFooterTagText: {
    fontFamily: 'Fira Sans',
    fontSize: 9,
    color: '#00FFA7',
  },
});
