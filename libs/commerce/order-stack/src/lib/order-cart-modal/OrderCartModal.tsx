/* eslint-disable @typescript-eslint/ban-ts-comment */
import React, { useEffect,useState } from 'react';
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
  getActiveCartOrder,
  getOrdersSliceState,
  OrderLine,
  useAppSelector,
  useCreateActiveOrderMutation,
  getPrincipalWorkspaceDetails,
} from '@zonofi/seller-rtk-store';

interface Item {
  skuId: number;
  productName: string;
  productDescription: string;
  productQty: number;
  discount: boolean;
  originalAmount: string;
  discountedAmount: string;
}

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

  const principalWorkspaceDetails = useAppSelector(getPrincipalWorkspaceDetails);
  

  const [addToActiveOrder, addToActiveOrderResponse] = useCreateActiveOrderMutation();
  // const [cardOrderState, setCartOrderState] = useState(cartOrderDetails);
  

  const cartOrderDetails = useAppSelector(getActiveCartOrder);
  const [activeOrder,updateActiveOrder] = useState(cartOrderDetails);

  const noOfItemsInCart = activeOrder?.orderLine?.length;
  console.log('rakshit56',activeOrder);
  const activeOrderDetails = activeOrder?.orderLine;

  
  
  const postBody = {
  CreateActiveOrderRequest : {
    customerId: principalWorkspaceDetails?.inviteId,
    lines: [
        {
            productVariantId: "5706",
            quantity: 20
        },
        {
            productVariantId: "5705",
            quantity: 10
        },
        {
            productVariantId: "4770",
            quantity: 10
        }
    ]
},
  workspaceId : principalWorkspaceDetails?.sellerId
}

useEffect(() => {
  if(principalWorkspaceDetails?.sellerId){
    placeActiveOrder()}
}, [principalWorkspaceDetails]);

  const placeActiveOrder= () => {
    addToActiveOrder(postBody);
  }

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

  const cartItems1 : Item[] | undefined = activeOrderDetails?.map((item: OrderLine) => {
    const x: Item= {
    skuId : item?.id,
    productName : item?.skuName,
    productDescription : `Pack of 12`,
    productQty : item?.quantity,
    discount : item.proratedLinePrice === item.discountedLinePrice? false : true,
    originalAmount : item?.proratedLinePrice,
    discountedAmount : item?.discountedLinePrice,
  }
    return x;
  });

  console.log('RakshitYay',cartItems1);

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
    // eslint-disable-next-line react/jsx-no-useless-fragment
    <>
    { (cartItems1 && activeOrder) && (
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
           <OrderCartItemList list={cartItems1} activeOrder={activeOrder} updateActiveOrder={updateActiveOrder}/> 
          <View style={styles.buttonContainer}>
            <Button
              text={Strings.PLACE_ORDER}
              variant="gradient"
              gradientColors={Object.values(colors.blueGreenLinearGradient)}
              textStyle={styles.semiBoldWhite16}
              style={styles.button}
              onPress={placeActiveOrder}
            />
          </View>
        </View>
      </View>
    </ReactNativeModal> ) }
    </>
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
