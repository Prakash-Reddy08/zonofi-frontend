import { SVGS } from '@zonofi/commerce-design-system';
import {
  dispatch,
  getCartModalState,
  toggleCartModal,
  toggleExtendedCartModal,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { Strings, ThemeContext, colors } from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  View,
  Dimensions,
  ScrollView,
} from 'react-native';
import CartSummary from '../cart-summary/cart-summary';
import _ from 'lodash';
import CartFilters from '../cart-filters/cart-filters';
import CartTabs from '../cart-tabs/cart-tabs';
import { Modal } from 'react-bootstrap';
import CartHeader from '../cart-header/cart-header';
import { Divider } from 'react-native-paper';
import { Button } from '@zonofi/seller-design-system';
import GroupedDataAccordion from '../grouped-data-accordion/grouped-data-accordion';
import { CartOrder, Orderline } from '../orders-cart/orders-cart';
import MiniCartAccordion from '../mini-cart-accordion/mini-cart-accordion';

/* eslint-disable-next-line */
export interface MiniCartProps {
  cartOrdersData: CartOrder[];
}

export const MiniCart: React.FC<MiniCartProps> = ({ cartOrdersData }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const showModal = useAppSelector(getCartModalState);
  const closeCart = () => dispatch(toggleCartModal());
  const openExtended = () => dispatch(toggleExtendedCartModal());

  const { width, height } = Dimensions.get('window');
  const [selectedTab, setSelectedTab] = useState(0);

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
        backdropFilter: 'blur(10px)',
        backgroundColor: colors.eerieBlack.opacity40,
      }}
    >
      <View
        style={[
          styles.container,
          {
            backgroundColor: theme.primary,
            left: width * 0.6,
          },
        ]}
      >
        <View style={{ backgroundColor: theme.linearGradient.primary }}>
          <View style={[{ paddingVertical: 17 }, styles.paddingH20]}>
            <CartHeader cartType="mini" />
          </View>
          <Divider style={styles.divider} />
          <View style={styles.paddingH20}>
            <CartSummary cartType="mini" />
          </View>
          <Divider style={styles.divider} />
          <View style={styles.paddingH20}>
            <CartFilters searchData={searchData} onSearch={onSearch} />
          </View>
          <Divider style={[styles.divider, styles.zIndexNeg]} />
          <View style={styles.zIndexNeg}>
            <CartTabs
              variant="continuous"
              uploadOrders={uploadOrders.length}
              emailOrders={emailOrders.length}
              selected={selectedTab}
              setSelected={setSelectedTab}
            />
          </View>
          <Divider style={[styles.divider, styles.zIndexNeg]} />
        </View>
        <ScrollView style={styles.zIndexNeg}>
          <MiniCartAccordion orderData={reqOrderData} />
        </ScrollView>
        <Button
          variant={'gradient'}
          text={Strings.CHECKOUT}
          outerStyle={{ margin: 16 }}
          style={{
            paddingVertical: 16,
            paddingHorizontal: 40,
            borderRadius: 6,
          }}
        />
      </View>
      <TouchableOpacity
        style={{
          position: 'absolute',
          left: width * 0.6 - 41,
          top: height / 2 - 207 / 2,
        }}
        onPress={openExtended}
      >
        <img src={SVGS.DrawerMarker} />
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'absolute',
    top: 0,
    bottom: 0,
    right: 0,
    justifyContent: 'space-between',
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
  divider: { backgroundColor: colors.chineseWhite.color, height: 1 },
  paddingH20: { paddingHorizontal: 20 },
  zIndexNeg: { zIndex: -1 },
});

export default MiniCart;
