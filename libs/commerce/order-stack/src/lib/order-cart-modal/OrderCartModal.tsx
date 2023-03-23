import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import ReactNativeModal from 'react-native-modal';
import { Divider } from 'react-native-paper';
import EasyIcon from 'react-native-easy-icon';
import { OrderCartItemList } from '../order-cart-item-list/OrderCartItemList';
import { useRTKStore } from '@zonofi/seller-utilities';
import {
  colors,
  fontConfig,
  Strings,
  Button,
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import {
  closeCartModal,
  dispatch,
  getActiveOrder,
  getCartModalState,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

/* eslint-disable-next-line */
export interface OrderCartModalProps { }

export const OrderCartModal: React.FC<OrderCartModalProps> = () => {

  const activeOrder = useAppSelector(getActiveOrder);
  const cartSummaryItems = [
    {
      title: Strings.TOTAL_SKU_COUNT,
      amount: activeOrder?.orderLine?.length || 0,
    },
    {
      title: Strings.TOTAL_ORDER_VALUE,
      amount: Strings.AMOUNT_RUPPES.replace('X', activeOrder?.totalWithTax),
    },

    {
      title: Strings.NET_ORDER_VALUE,
      amount: Strings.AMOUNT_RUPPES.replace('X', activeOrder?.total),
    },
  ];




  const modalState = useAppSelector(getCartModalState); const closeModal = () => {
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
                <View style={val.title !== 'Net Order Value' ? styles.summaryItemContainer : styles.summaryItemContainer2} >
                <Text style={styles.regularSilver12}>{val.title}</Text>
                <Text style={val.title !== 'Net Order Value' ? styles.regularWhite18 : styles.regularGreen18}>{val.amount}</Text>
              </View>
            ))}
          </View>
          <OrderCartItemList activeOrder={activeOrder} />
          <View style={styles.buttonContainer}>
            <Button
              text={Strings.PLACE_ORDER}
              variant="gradient"
              gradientColors={Object.values(colors.blueGreenLinearGradient)}
              textStyle={styles.semiBoldWhite16}
              style={styles.button}
            />
          </View>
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
    marginHorizontal: 20,
    marginVertical: 17,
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
    flex: 1
  },
  summaryItemContainer2: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
    paddingHorizontal: 30,
    flex: 1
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
});
