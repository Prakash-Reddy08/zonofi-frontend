import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Image,
} from 'react-native';
import ReactNativeModal from 'react-native-modal';
import { Divider } from 'react-native-paper';
import EasyIcon from 'react-native-easy-icon';
import { OrderCartItemList } from '../order-cart-item-list/OrderCartItemList';
import { PNGS } from '@zonofi/commerce-design-system';
import { colors, fontConfig, Strings, Button } from '@zonofi/shared';
import {
  closeCartModal,
  dispatch,
  getOrder,
  getCartModalState,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useLazyGetActiveOrderQuery,
  useUpdateOrderMutation,
  getActiveOrder,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';

enum OperationType {
  SUBTRACT = 'SUB',
  NONE = '',
  ADD = 'ADD',
}

/* eslint-disable-next-line */
export interface OrderCartModalProps { }

export const OrderCartModal: React.FC<OrderCartModalProps> = () => {
  const activeOrder = useAppSelector(getActiveOrder);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [paymentSummaryModalVisible, setPaymentSummaryModalVisible] =
    useState(false);
  const [updateOrder] = useUpdateOrderMutation();
  const [fetchActiveOrder] = useLazyGetActiveOrderQuery();

  React.useEffect(() => {
    if (selectedPrincipal?.sellerId && selectedPrincipal?.inviteId)
      fetchActiveOrder({
        sellerWorkspaceId: selectedPrincipal?.sellerId,
        customerInviteId: selectedPrincipal?.inviteId,
      });
  }, [selectedPrincipal?.sellerId]);

  const cartSummaryItems = [
    {
      title: Strings.TOTAL_SKU_COUNT,
      amount: activeOrder?.summary?.totalOrder,
    },
    {
      title: Strings.TOTAL_ORDER_VALUE,
      amount: Strings.AMOUNT_RUPPES.replace(
        'X',
        activeOrder?.summary?.totalSubTotalWithTaxAmount?.toLocaleString()
      ),
    },

    {
      title: Strings.NET_ORDER_VALUE,
      amount: Strings.AMOUNT_RUPPES.replace(
        'X',
        activeOrder?.summary?.totalSubTotal?.toLocaleString()
      ),
    },
  ];

  const paymentSummary = [
    {
      label: Strings.ORDER_VALUE,
      amount: activeOrder?.summary?.totalSubTotal,
      type: OperationType.NONE,
    },
    {
      label: Strings.DISCOUNT,
      amount: activeOrder?.summary?.totalTaxAmount,
      type: OperationType.SUBTRACT,
    },
    {
      label: Strings.TOTAL_ORDER_VALUE,
      amount: activeOrder?.summary?.totalSubTotalWithTaxAmount,
      type: OperationType.NONE,
    },
    {
      label: Strings.TAX,
      amount: activeOrder?.summary?.totalTaxAmount,
      type: OperationType.ADD,
    },
  ];

  const parseText = (paymentSummaryItem: {
    label: any;
    amount: number | undefined;
    type: string;
  }) => {
    let value = Strings.AMOUNT_RUPPES.replace(
      'X',
      paymentSummaryItem?.amount?.toLocaleString()
    );
    let color = colors.white.color;

    if (paymentSummaryItem.type === OperationType.ADD) {
      value = `+ ${value}`;
    } else if (paymentSummaryItem.type === OperationType.SUBTRACT) {
      value = `- ${value}`;
      color = colors.munsellGreen.color;
    }

    return {
      value,
      color,
    };
  };

  const modalState = useAppSelector(getCartModalState);
  const closeModal = () => {
    dispatch(closeCartModal());
  };

  return (
    <ReactNativeModal
      coverScreen={false}
      isVisible={modalState}
      animationIn={'slideInRight'}
      animationOut={'slideOutRight'}
      swipeDirection={'right'}
      onSwipeStart={() => {
        closeModal();
      }}
      onBackdropPress={() => {
        closeModal();
      }}
      style={styles.modal}
    >
      <TouchableOpacity
        onPress={() => {
          closeModal();
        }}
        style={[styles.blur, { height: Dimensions.get('screen').height }]}
      />
      <View style={styles.flexRowJustifyEnd}>
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.regularWhite25}>{Strings.YOUR_CART}</Text>
            <EasyIcon
              name="close-circle"
              type={'ionicon'}
              color={colors.graniteGrey.color}
              size={25}
              onPress={() => {
                closeModal();
              }}
            />
          </View>
          <Divider style={styles.divider} />
          <View style={styles.flexRowCenter}>
            {cartSummaryItems.map((val) => (
              <View
                style={
                  val.title !== 'Net Order Value'
                    ? styles.summaryItemContainer
                    : styles.summaryItemContainer2
                }
              >
                <Text style={styles.regularSilver12}>{val.title}</Text>
                <Text
                  style={
                    val.title !== 'Net Order Value'
                      ? styles.regularWhite18
                      : styles.regularGreen18
                  }
                >
                  {val.amount}
                </Text>
              </View>
            ))}
          </View>
          <OrderCartItemList orderLine={_.flatMap(activeOrder?.orders, "orderLine") || []} />
          {paymentSummaryModalVisible && (
            <View style={styles.paymentModal}>
              <TouchableOpacity
                onPress={() => {
                  setPaymentSummaryModalVisible(false);
                }}
              >
                <Image
                  source={{ uri: PNGS.ArrowDown }}
                  style={styles.arrowDown}
                />
              </TouchableOpacity>
              <View style={styles.footerContainer}>
                <Text style={styles.BoldWhite16}>
                  {Strings.PAYMENT_SUMMARY}
                </Text>
                <Divider style={styles.divider} />

                {paymentSummary.map((val) => (
                  <View style={styles.summaryItemContainer3}>
                    <Text style={styles.manteeRegular14}>{val.label}</Text>

                    <Text
                      style={[
                        styles.semiBold16,
                        {
                          color: parseText(val).color,
                        },
                      ]}
                    >
                      {parseText(val).value}
                    </Text>
                  </View>
                ))}
                <Divider style={styles.divider} />

                <View style={styles.paymentTotalContainer}>
                  <View>
                    <Text style={styles.BoldWhite22}>{Strings.TOTAL}</Text>
                    <Text style={[styles.regularWhite12]}>
                      {Strings.INCLUDING_ALL_TAXES}
                    </Text>
                  </View>

                  <Text style={styles.munsellGreenBold22}>
                    {Strings.AMOUNT_RUPPES.replace(
                      'X',
                      activeOrder?.summary?.totalSubTotalWithTaxAmount?.toLocaleString()
                    )}
                  </Text>
                </View>
                <View style={styles.paymentTotal}>
                  <View>
                    <Text style={styles.BoldWhite16}>
                      {Strings.Total_Amount}
                    </Text>
                    <Text style={styles.munsellGreenBold22}>
                      {Strings.AMOUNT_RUPPES.replace(
                        'X',
                        activeOrder?.summary?.totalSubTotalWithTaxAmount?.toLocaleString()
                      )}
                    </Text>
                  </View>
                  <View style={styles.orderButtonContainer}>
                    <Button
                      onPress={() => {
                        // activeOrder?.orderMetaData &&
                        //   updateOrder({
                        //     body: {
                        //       documentDate: activeOrder?.documentDate,
                        //       status: OrderStatus.WAITING_FOR_CONFIRMATION,
                        //       orderMetaData: { ...activeOrder?.orderMetaData },
                        //       orderLine: [],
                        //     },
                        //     workspaceId: selectedPrincipal?.sellerId,
                        //   });
                      }}
                      text={Strings.PLACE_ORDER}
                      variant="gradient"
                      gradientColors={Object.values(
                        colors.blueGreenLinearGradient
                      )}
                      textStyle={styles.BoldWhite16}
                      style={styles.orderButton}
                    />
                  </View>
                </View>
              </View>
            </View>
          )}
          {!paymentSummaryModalVisible && (
            <TouchableOpacity
              onPress={() => {
                setPaymentSummaryModalVisible(true);
              }}
            >
              <View style={{ height: 68 }} />
              <Image source={{ uri: PNGS.ArrowUp }} style={styles.arrowUp} />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </ReactNativeModal>
  );
};

const styles = StyleSheet.create({
  modal: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    margin: 0,
  },
  blur: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    backdropFilter: 'blur(5px)',
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  container: {
    flexDirection: 'column',
    flex: 1,
    height: '100vh',
    backgroundColor: colors.gunMetal.primary,
  },
  divider: {
    backgroundColor: colors.manatee.opacity20,
    height: 2,
    marginVertical: '2%',
  },
  header: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    marginHorizontal: 10,
    marginVertical: 10,
  },
  regularWhite25: {
    ...fontConfig.default.regular,
    color: colors.white.color,
    fontSize: 25,
  },
  regularSilver12: {
    color: colors.metallicSilver.color,
    ...fontConfig.default.regular,
    fontSize: 12,
  },
  regularWhite18: {
    color: colors.white.color,
    ...fontConfig.default.regular,
    fontSize: 18,
  },
  regularGreen18: {
    color: colors.crayolaGreen.color,
    ...fontConfig.default.regular,
    fontSize: 18,
  },
  flexRowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  flexRowJustifyEnd: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  summaryItemContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
    paddingHorizontal: 30,
    borderRightWidth: 0.8,
    borderRightColor: 'white',
    flex: 1,
  },
  summaryItemContainer2: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
    paddingHorizontal: 30,
    flex: 1,
  },
  buttonContainer: {
    backgroundColor: colors.gunMetal.teritiary,
    paddingVertical: 19,
    paddingHorizontal: 30,
  },
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 19,
    borderRadius: 6,
  },
  semiBoldWhite16: {
    ...fontConfig.default.semiBold,
    fontSize: 16,
    color: colors.white.color,
  },
  footerContainer: {
    flexDirection: 'column',
    paddingHorizontal: 20,
    paddingVertical: 20,
    marginHorizontal: 10,
    borderRadius: 6,
  },
  BoldWhite16: {
    ...fontConfig.default.semiBold,
    color: colors.white.color,
    fontSize: 16,
    marginTop: 5,
    textAlign: 'center',
  },
  BoldWhite22: {
    ...fontConfig.default.bold,
    color: colors.white.color,
    fontSize: 22,
    marginTop: 5,
  },
  regularWhite12: {
    color: colors.white.color,
    fontSize: 12,
    ...fontConfig.default.regular,
  },
  pTop10: {
    paddingTop: 10,
  },
  summaryItemContainer3: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  manteeRegular14: {
    color: colors.manatee.color,
    ...fontConfig.default.regular,
    fontSize: 14,
  },
  semiBold16: { ...fontConfig.default.semiBold, fontSize: 16 },
  paymentTotalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 5,
  },
  paymentTotal: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  munsellGreenBold22: {
    color: colors.munsellGreen.color,
    ...fontConfig.default.bold,
    fontSize: 22,
  },
  paymentModal: {
    backgroundColor: colors?.gunMetal.teritiary,
    height: 440,
    position: 'absolute',
    top: '45%',
    width: '100%',
  },
  arrowDown: {
    alignSelf: 'center',
    position: 'absolute',
    transition: 'width 3s',
    transitionDelay: '1s',
    top: -18,
    height: 36,
    width: 36,
  },
  arrowUp: {
    alignSelf: 'center',
    position: 'absolute',
    top: -30,
    height: 36,
    width: 36,
  },
  orderButtonContainer: {
    backgroundColor: colors.gunMetal.teritiary,
    paddingVertical: 19,
  },
  orderButton: {
    width: 277,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 19,
    borderRadius: 6,
  },
});
