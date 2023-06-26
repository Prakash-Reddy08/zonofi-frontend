import { SVGS } from '@zonofi/commerce-design-system';
import {
  POLineData,
  PoFile,
  PoSummary,
  dispatch,
  getCartModalState,
  toggleCartModal,
  toggleExtendedCartModal,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { OrderImportSourceEnum, ThemeContext, colors } from '@zonofi/shared';
import React, {
  useContext,
  useEffect,
  useState,
  useRef,
  useMemo,
  useCallback,
} from 'react';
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
import MiniCartAccordion from '../mini-cart-accordion/mini-cart-accordion';
import CheckoutButton from '../checkout-button/checkout-button';

/* eslint-disable-next-line */
export interface MiniCartProps {
  cartData: PoFile[];
  cartsummary?: PoSummary;
}

export const MiniCart: React.FC<MiniCartProps> = ({
  cartData,
  cartsummary,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const filterRef = useRef();
  const showModal = useAppSelector(getCartModalState);
  const closeCart = () => dispatch(toggleCartModal());
  const openExtended = () => dispatch(toggleExtendedCartModal());
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [expandedId, setExpandedId] = useState<number[]>([]);

  const { width, height } = Dimensions.get('window');
  const [selectedTab, setSelectedTab] = useState(0);

  const manualOrders = cartData.filter(
    (x) => x.importSource === OrderImportSourceEnum.MANUAL
  );
  const uploadOrders = cartData.filter(
    (x) => x.importSource === OrderImportSourceEnum.UPLOAD
  );
  const emailOrders = cartData.filter(
    (x) => x.importSource === OrderImportSourceEnum.EMAIL
  );

  const [searchData, setSearchData] = useState<
    { title: PoFile; data: POLineData[] }[]
  >([]);

  React.useMemo(() => {
    const manualOrdersData = cartData?.filter(
      (x) => x.importSource === OrderImportSourceEnum.MANUAL
    );
    if (manualOrdersData && selectedTab === 0) {
      setSelectedIds(manualOrdersData?.map((x) => x.id));
    } else {
      setSelectedIds([]);
    }
  }, [selectedTab, cartData]);

  const getOrderType = useCallback(() => {
    if (selectedTab === 0) return OrderImportSourceEnum.MANUAL;
    if (selectedTab === 1) return OrderImportSourceEnum.UPLOAD;

    return OrderImportSourceEnum.EMAIL;
  }, [selectedTab]);

  const getOrderData = useCallback(() => {
    if (selectedTab === 0) return manualOrders;
    if (selectedTab === 1) return uploadOrders;

    return emailOrders;
  }, [selectedTab]);

  const onSearch = (searchKey: string) => {};

  const onChangeTab = (tab: number) => {
    setSelectedTab(tab);
    setSelectedIds([]);
    setExpandedId([]);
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
            left: width * 0.5,
          },
        ]}
      >
        <View style={{ backgroundColor: theme.linearGradient.primary }}>
          <View style={[{ paddingVertical: 17 }, styles.paddingH20]}>
            <CartHeader cartType="mini" />
          </View>
          <Divider style={styles.divider} />
          <View style={styles.paddingH20}>
            <CartSummary cartType="mini" summary={cartsummary} />
          </View>
          <Divider style={styles.divider} />
          <View style={styles.paddingH20}>
            <CartFilters
              filterRef={filterRef}
              searchData={searchData}
              onSearch={onSearch}
            />
          </View>
          <Divider style={[styles.divider, styles.zIndexNeg]} />
          <View style={styles.zIndexNeg}>
            <CartTabs
              variant="continuous"
              uploadOrders={uploadOrders.length}
              emailOrders={emailOrders.length}
              selected={selectedTab}
              onChangeTab={onChangeTab}
            />
          </View>
          <Divider style={[styles.divider, styles.zIndexNeg]} />
        </View>
        <ScrollView style={styles.zIndexNeg}>
          <MiniCartAccordion
            orderData={
              selectedTab === 0
                ? manualOrders
                : selectedTab === 1
                ? uploadOrders
                : emailOrders
            }
            selectedTab={selectedTab}
            selectedIds={selectedIds}
            setSelectedIds={setSelectedIds}
            expandedId={expandedId}
            setExpandedId={setExpandedId}
            filterRef={filterRef}
          />
        </ScrollView>
        <View style={styles.paddingH20}>
          <CheckoutButton
            orderData={getOrderData()}
            orderType={getOrderType()}
            summary={cartsummary}
            selectedIds={selectedIds}
          />
        </View>
      </View>
      <TouchableOpacity
        style={{
          position: 'absolute',
          left: width * 0.5 - 41,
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
