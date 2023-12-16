import {
  CreateOrderResponse,
  dispatch,
  getOrder,
  getPrincipalWorkspaceDetails,
  showToast,
  useAppSelector,
  useCreateOrUpdateOrderMutation,
} from '@zonofi/seller-rtk-store';
import {
  colors,
  ErrorVariants,
  fontConfig,
  OrderStatus,
  ThemeContext,
} from '@zonofi/shared';
import moment from 'moment';
import React, { useContext, useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import FulfillmentSelectInput from '../fulfillment-select-input/fulfillment-select-input';

interface OrderSummaryHeaderProps {
  navigate: () => void;
  emptyOrder?: boolean;
  summaryData: {
    label: string;
    value: number | string;
    color?: string;
  }[];
  orderDetails?: CreateOrderResponse;
}

export const OrderSummaryHeader: React.FC<OrderSummaryHeaderProps> = ({
  navigate,
  summaryData,
  emptyOrder,
  orderDetails,
}) => {
  const [showState, setShowState] = useState(false);
  const [status, setStatus] = useState('Draft');
  const [post, response] = useCreateOrUpdateOrderMutation();
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const SummaryCard = (label: string, value: number, color?: string) => {
    return (
      <View style={styles.summaryCardView}>
        <Text
          style={[
            styles.labelStyles,
            { fontFamily: theme.fontConfig.regular.fontFamily },
          ]}
        >
          {label}
        </Text>
        <Text
          style={[
            styles.amountStyles,
            {
              color: color ?? theme.text.primary,
              fontFamily: theme.fontConfig.regular.fontFamily,
            },
          ]}
        >
          {value}
        </Text>
      </View>
    );
  };

  const getStatus = (val: string) => {
    switch (val) {
      case 'WaitingForCNF':
        return 'Submitted';
      case 'Active':
        return 'Active';
      case 'PaymentAuthorized':
        return 'Draft';
      case 'Confirmed':
        return 'Confirmed';
      case 'Billed':
        return 'Billed';
      default:
        return val;
    }
  };

  const getTag = () => {
    return (
      <View
        style={[
          styles.tagContainer,
          {
            backgroundColor:
              status === 'Active'
                ? colors.crayolaGreen.secondary
                : status === 'Cancelled'
                ? colors.blackCoffee.color
                : status === 'Draft'
                ? colors.jade.color
                : theme.tag,
          },
        ]}
      >
        <Text
          style={[
            styles.tagText,
            {
              color:
                status === 'Active'
                  ? colors.munsellGreen.color
                  : status === 'Cancelled'
                  ? colors.venetianRed.color
                  : status === 'Draft'
                  ? colors.white.color
                  : colors.manatee.color,
              fontFamily: theme.fontConfig.regular.fontFamily,
            },
          ]}
        >
          {status}
        </Text>
      </View>
    );
  };
  useEffect(() => {
    if (orderDetails?.status) {
      setStatus(getStatus(orderDetails?.status));
    }
  }, [orderDetails]);

  //TODO:ORDER
  const submitOrder = async () => {
    // const body = {
    //   documentDate: orderDetails?.documentDate,
    //   status:
    //     principalWorkspaceDetails?.type === 'P'
    //       ? OrderStatus.WAITING_FOR_CONFIRMATION
    //       : OrderStatus.CONFIRMED,
    //   orderMetaData: { ...orderDetails?.orderMetaData },
    //   orderLine: [],
    // };
    // try {
    //   await post({
    //     //@ts-ignore
    //     body: body,
    //     workspaceId: principalWorkspaceDetails?.sellerId,
    //   }).unwrap();
    //   dispatch(
    //     showToast({
    //       message: `Order ${orderDetails?.id} updated successfully...`,
    //       type: ErrorVariants.SUCCESS,
    //       canDisplay: true,
    //       responseStatus: 'Success',
    //     })
    //   );
    //   navigate();
    // } catch (err: any) {
    //   console.log(err);
    //   dispatch(
    //     showToast({
    //       message: err?.data?.message,
    //       type: ErrorVariants.DANGER,
    //       canDisplay: true,
    //       responseStatus: 'Error',
    //     })
    //   );
    // }
  };

  const displayButton = () => {
    if (
      principalWorkspaceDetails?.type === 'S' &&
      orderDetails?.status !== OrderStatus.BILLED &&
      orderDetails?.status !== OrderStatus.CONFIRMED
    ) {
      return true;
    } else if (
      principalWorkspaceDetails?.type === 'P' &&
      orderDetails?.status !== OrderStatus.WAITING_FOR_CONFIRMATION &&
      orderDetails?.status !== OrderStatus.CONFIRMED
    ) {
      return true;
    } else {
      return false;
    }
  };

  return (
    <View style={[styles.mainContainer, { backgroundColor: theme.table.card }]}>
      <View style={styles.subViewContainer}>
        <Icon
          type="ionicon"
          name="chevron-back"
          color={theme.text.primary}
          size={32}
          style={styles.iconBack}
          onPress={navigate}
        />

        <View style={[styles.statusSubView]}>
          <View style={{ flexDirection: 'row' }}>
            <Text
              style={[
                styles.orderidText,
                {
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                },
              ]}
            >
              {orderDetails?.id}
            </Text>
            <View style={styles.statusContainer}>
              <View style={styles.rowCenter}>
                <View style={{ paddingHorizontal: 6, marginVertical: 3 }}>
                  {getTag()}
                </View>
              </View>
            </View>
          </View>

          <Text
            style={[
              styles.cfaText,
              { fontFamily: theme.fontConfig.regular.fontFamily },
            ]}
          >
            {moment(orderDetails?.createdAt).format('D MMM, YYYY')}
          </Text>
        </View>
      </View>
      <View style={{ width: '12%' }}>
        <FulfillmentSelectInput orderDetails={orderDetails} />
      </View>
      <View style={[styles.summarView, { backgroundColor: theme.tag }]}>
        {summaryData?.map((el: any, index) => {
          return (
            <>
              {SummaryCard(el.label, el.value, el.color)}
              {index < summaryData?.length - 1 && (
                <View style={styles.summaryCardLine} />
              )}
            </>
          );
        })}
      </View>
      {!emptyOrder && displayButton() && (
        <TouchableOpacity style={styles.button} onPress={submitOrder}>
          <Text
            style={{ ...fontConfig.default.regular, color: colors.white.color }}
          >
            {principalWorkspaceDetails?.type === 'P' ? 'Submit' : 'Approve'}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  cfaSelectedView: {
    marginTop: 11,
  },
  statusSubView: {
    display: 'flex',
  },
  statusContainer: {
    display: 'flex',
    width: '92%',
  },
  orderidText: {
    fontSize: 20,
    // color: colors.zonoWhite.color,
    opacity: 1,
  },
  cfaText: {
    fontSize: 13,
    textTransform: 'capitalize',
    marginTop: 3,
    color: colors.metallicSilver.color,
    // ...fontConfig.default.regular,
  },
  draftText: {
    color: colors.mediumAquamarine.color,
    letterSpacing: 1,
    textTransform: 'uppercase',
    textAlign: 'center',
    fontSize: 12,
    margin: 'auto',
  },
  draftView: {
    borderRadius: 4,
    flexWrap: 'wrap',
    paddingHorizontal: 6,
    width: 64,
    height: 21,
    marginTop: 2,
    backgroundColor: colors.japaneseIndigo.primary,
    marginHorizontal: 6,
  },
  mainContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    // backgroundColor: colors.backgroundLinearGradient.firstColor,
    padding: 10,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    marginHorizontal: 10,
    marginTop: 10,
  },
  button: {
    backgroundColor: '#5BBE84',
    width: 100,
    height: 34,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  subViewContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBack: {
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 2,
    marginTop: -2,
  },
  summarView: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    // backgroundColor: colors.gunMetal.teritiary,
    borderRadius: 6,
    width: '55%',
    marginVertical: '0.5%',
    paddingVertical: 12,
  },
  summaryCardLine: {
    height: 30,
    width: 2,
    backgroundColor: colors.manatee.color,
  },
  summaryCardView: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  labelStyles: {
    color: colors.manatee.color,
    // fontFamily: 'Fira Sans',
    fontSize: 12,
  },
  amountStyles: {
    // color: colors.zonoWhite.color,
    // fontFamily: 'Fira Sans',
    fontSize: 20,
  },
  tagContainer: {
    backgroundColor: colors.mediumAquamarine.opacity30,
    borderRadius: 3,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  tagText: {
    color: colors.mediumAquamarine.color,
    // ...fontConfig.default.regular,
    fontSize: 12,
  },
  regularText: {
    ...fontConfig.default.regular,
    fontSize: 20,
    // color: colors.white.color,
    fontFamily: 'Fira Sans',
  },
  rowCenter: { flexDirection: 'row', alignItems: 'center' },
  regularText14Grey: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.independence.color,
  },
});

export default OrderSummaryHeader;
