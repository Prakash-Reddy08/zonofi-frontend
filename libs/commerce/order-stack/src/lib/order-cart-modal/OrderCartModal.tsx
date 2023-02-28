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

/* eslint-disable-next-line */
export interface OrderCartModalProps {}

export const OrderCartModal: React.FC<OrderCartModalProps> = () => {
  const cartSummaryItems = [
    {
      title: Strings.TOTAL_SKU_COUNT,
      amount: '25',
    },
    {
      title: Strings.TOTAL_ORDER_VALUE,
      amount: Strings.AMOUNT_RUPPES.replace('X', '50,000'),
    },

    {
      title: Strings.NET_ORDER_VALUE,
      amount: Strings.AMOUNT_RUPPES.replace('X', '50,000'),
    },
  ];

  const cartItems = [
    {
      skuId: '834AE36442',
      productName: 'Goodknight Active +Coil (Low Smoke)',
      productDescription: 'Pack of 12',
      productQty: 10,
      discount: true,
      originalAmount: 2900,
      discountedAmount: 2199,
    },
    {
      skuId: '834AE36442',
      productName: 'Goodknight Active +Coil (Low Smoke)',
      productDescription: 'Pack of 12',
      productQty: 10,
      discount: true,
      originalAmount: 2900,
      discountedAmount: 2199,
    },
    {
      skuId: '834AE36442',
      productName: 'Goodknight Active +Coil (Low Smoke)',
      productDescription: 'Pack of 12',
      productQty: 10,
      discount: true,
      originalAmount: 2900,
      discountedAmount: 2199,
    },
    {
      skuId: '834AE36442',
      productName: 'Goodknight Active +Coil (Low Smoke)',
      productDescription: 'Pack of 12',
      productQty: 10,
      discount: true,
      originalAmount: 2900,
      discountedAmount: 2199,
    },
    {
      skuId: '834AE36442',
      productName: 'Goodknight Active +Coil (Low Smoke)',
      productDescription: 'Pack of 12',
      productQty: 10,
      discount: false,
      originalAmount: 2100,
      discountedAmount: 0,
    },
  ];

  const [modalState, setModalState] = React.useState<boolean | undefined>(
    false
  );

  const { observeStore, dispatchCloseCartModal } = useRTKStore();

  React.useEffect(() => {
    const d = observeStore((curr) => {
      setModalState(curr?.miscellaneous?.cartModalState);
    });

    return () => {
      d();
    };
  }, []);

  const closeModal = () => {
    dispatchCloseCartModal();
    setModalState(false);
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
            <Text style={styles.regularWhite22}>{Strings.YOUR_CART}</Text>
            <EasyIcon
              name="closecircle"
              type={'antdesign'}
              color={colors.onyx.color}
              size={21}
              onPress={() => {
                closeModal();
              }}
            />
          </View>
          <Divider style={styles.divider} />
          <View style={styles.flexRowCenter}>
            {cartSummaryItems.map((val) => (
              <View style={styles.summaryItemContainer}>
                <Text style={styles.regularSilver12}>{val.title}</Text>
                <Text style={styles.regularWhite18}>{val.amount}</Text>
              </View>
            ))}
          </View>
          <OrderCartItemList list={cartItems} />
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
  regularWhite22: {
    ...fontConfig.default.regular,
    color: colors.white.color,
    fontSize: 22,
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
  flexRowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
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
    paddingHorizontal: 20,
    borderRightWidth: 2,
    borderRightColor: 'white',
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
