import {
  dispatch,
  getExtendedCartState,
  toggleExtendedCartModal,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';
import { StyleSheet, View, ScrollView } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import CartSummary from '../cart-summary/cart-summary';
import CartAccordian from '../cart-accordian/cart-accordian';
import _ from 'lodash';
import CartFilters from '../cart-filters/cart-filters';
import CartTabs from '../cart-tabs/cart-tabs';
import { Modal } from 'react-bootstrap';
import CartHeader from '../cart-header/cart-header';
import { CartOrder, Orderline } from '../orders-cart/orders-cart';

/* eslint-disable-next-line */
export interface ExtendedOrdersCartProps {
  cartOrdersData: CartOrder[];
}

export const ExtendedOrdersCart: React.FC<ExtendedOrdersCartProps> = ({
  cartOrdersData,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const showModal = useAppSelector(getExtendedCartState);
  const closeCart = () => dispatch(toggleExtendedCartModal());

  const [selectedTab, setSelectedTab] = useState(0);
  const [sort, setSort] = useState<{ by: string; direction: string }>({
    by: '',
    direction: 'ASC',
  });

  const manualOrders = cartOrdersData.filter((x) => x.orderType === 'manual');
  const uploadOrders = cartOrdersData.filter((x) => x.orderType === 'upload');
  const emailOrders = cartOrdersData.filter((x) => x.orderType === 'email');
  const [reqOrderData, setReqOrderData] = useState<CartOrder[]>([]);

  useEffect(() => {
    setReqOrderData(
      selectedTab === 0
        ? manualOrders
        : selectedTab === 1
        ? uploadOrders
        : emailOrders
    );
  }, [selectedTab]);

  const [searchData, setSearchData] = useState<
    { title: CartOrder; data: Orderline[] }[]
  >([]);

  const onSearch = (searchKey: string) => {
    if (searchKey.length > 2) {
      const res = cartOrdersData?.map((x) => {
        const { orderlines, ...order } = x;
        return {
          title: order,
          data: orderlines
            ? orderlines?.filter((y) =>
                y.product.toLowerCase().includes(searchKey.toLowerCase())
              )
            : [],
        };
      });
      setSearchData(
        res?.filter((x) => !_.isUndefined(x.data) && !_.isEmpty(x.data)) ?? []
      );
    } else {
      setSearchData([]);
    }
  };

  return (
    <Modal
      show={showModal}
      onHide={closeCart}
      fullscreen
      centered
      style={{
        position: 'fixed',
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 1055,
      }}
    >
      <ScrollView
        style={[
          styles.container,
          { backgroundColor: theme.linearGradient.secondary },
        ]}
      >
        <CartHeader cartType="unified" />
        <View style={styles.paddingV16}>
          <CartSummary cartType="unified" />
        </View>
        <CartFilters searchData={searchData} onSearch={onSearch} />
        <View style={styles.zIndexNeg}>
          <CartTabs
            variant="separated"
            uploadOrders={uploadOrders.length}
            emailOrders={emailOrders.length}
            selected={selectedTab}
            setSelected={setSelectedTab}
          />
        </View>
        <View
          style={[
            { backgroundColor: theme.primary },
            {
              borderBottomLeftRadius: 8,
              borderBottomRightRadius: 8,
              width: '100%',
              paddingVertical: 16,
            },
            styles.zIndexNeg,
          ]}
        >
          <CartAccordian
            orderData={reqOrderData}
            sort={sort}
            setSort={setSort}
          />
        </View>
      </ScrollView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: wp(2),
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  paddingV16: { paddingVertical: 16 },
  icon: {
    paddingVertical: 13,
    borderRadius: 6,
    marginVertical: 10,
    paddingHorizontal: 15,
    marginHorizontal: 7,
    borderWidth: 1,
  },
  zIndexNeg: { zIndex: -1 },
});

export default ExtendedOrdersCart;
