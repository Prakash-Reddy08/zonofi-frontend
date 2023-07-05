import {
  POLineData,
  PoFile,
  PoSummary,
  closeCartModal,
  closeExtendedCartModal,
  dispatch,
  getExtendedCartState,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useGetProductsListMutation,
} from '@zonofi/seller-rtk-store';
import React, {
  useContext,
  useState,
  useRef,
  useCallback,
  useMemo,
} from 'react';
import { OrderImportSourceEnum, ThemeContext, highlight } from '@zonofi/shared';
import { StyleSheet, View, ScrollView } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import CartSummary from '../cart-summary/cart-summary';
import CartAccordian from '../cart-accordian/cart-accordian';
import _ from 'lodash';
import CartFilters from '../cart-filters/cart-filters';
import CartTabs from '../cart-tabs/cart-tabs';
import { Modal } from 'react-bootstrap';
import CartHeader from '../cart-header/cart-header';
import ProductSearchCard from '../product-search-card/product-search-card';
import { ToastComponent } from '@zonofi/seller-components';

/* eslint-disable-next-line */
export interface ExtendedOrdersCartProps {
  cartData: PoFile[];
  cartsummary?: PoSummary;
  poFileId: string;  
  getGroupedLineData: (
    lines: POLineData[],
    segment: string,
    cartType: 'unified' | 'mini'
  ) => { id: string; name: string; subRows: any[] }[];
}

export const ExtendedOrdersCart: React.FC<ExtendedOrdersCartProps> = ({
  cartData,
  cartsummary,
  getGroupedLineData,
  poFileId
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const filterRef = useRef();
  const showModal = useAppSelector(getExtendedCartState);
  const closeCart = () => {
    dispatch(closeExtendedCartModal());
    dispatch(closeCartModal());
  };

  const [productSearchEnter, productSearchEnterResponse] =
    useGetProductsListMutation();
  const [productSearch, productSearchResponse] = useGetProductsListMutation();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [showSearchCard, setShowSearchCard] = useState(true);
  const [selectedId, setSelectedId] = useState(0);
  const [searchKey, setSearchKey] = useState('');
  const [expandedId, setExpandedId] = useState<number[]>([]);
  const [selectedTab, setSelectedTab] = useState(0);
  const [sort, setSort] = useState<{ by: string; direction: string }>({
    by: '',
    direction: 'ASC',
  });

  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const getOrderType = useCallback(() => {
    if (selectedTab === 0) return OrderImportSourceEnum.MANUAL;
    if (selectedTab === 1) return OrderImportSourceEnum.UPLOAD;

    return OrderImportSourceEnum.EMAIL;
  }, [selectedTab]);
  const [searchData, setSearchData] = useState([]);

  const manualOrders = useMemo(
    () =>
      cartData.filter((x) => x.importSource === OrderImportSourceEnum.MANUAL),
    [cartData]
  );

  const uploadOrders = useMemo(
    () =>
      cartData.filter((x) => x.importSource === OrderImportSourceEnum.UPLOAD),
    [cartData]
  );
  const emailOrders = useMemo(
    () =>
      cartData.filter((x) => x.importSource === OrderImportSourceEnum.EMAIL),
    [cartData]
  );

  const getOrderData = useCallback(() => {
    if (selectedTab === 0) return manualOrders;
    if (selectedTab === 1) return uploadOrders;

    return emailOrders;
  }, [selectedTab, cartData]);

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

  const renderSearchCard = (item: any, searchKey: string) => {
    return (
      <ProductSearchCard
        key={'extendedCart'}
        name={highlight(item?.productVariants[0]?.name, searchKey)}
        sku={highlight(item?.productVariants[0]?.sku, searchKey)}
        item={item?.productVariants[0]}
        pts={(item?.productVariants[0]?.price / 100 ?? 0)?.toFixed(2)}
        moq={item?.productVariants[0]?.minOrderQty}
        currentStock={item?.productVariants[0]?.stock}
        collections={[
          ...(item?.productVariants[0]?.promotions ?? []),
          ...(item?.productVariants[0]?.collections ?? []),
        ]}
        setSelectedId={setSelectedId}
        selectedId={item?.productVariants[0]?.id}
        data={item?.productVariants[0]}
      />
    );
  };

  const getProductSearch = (eventType: string) => {
    const params = {
      workspaceId: selectedPrincipal?.sellerId,
      params: {
        pageNo: 1,
        pageSize: 40,
        customerWorkspaceId: selectedPrincipal?.customerId,
      },
      body: {
        searchKey: searchKey,
        includeFacets: true,
        includeDivisions: true,
        includeCollections: true,
        includeCFAs: true,
      },
      dispatchFilter: true,
    };

    if (eventType === 'searchTerm' && searchKey) {
      productSearch(params);
    } else {
      productSearchEnter(params);
    }
  };

  const handleKeyEnter = () => {
    setShowSearchCard(false);
    getProductSearch('keyEnter');
  };

  React.useEffect(() => {
    if (searchKey) {
      getProductSearch('searchTerm');
    }
  }, [searchKey]);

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
          <CartSummary
            cartType="unified"
            summary={cartsummary}
            selectedIds={selectedIds}
            orderType={getOrderType()}
            orderData={getOrderData()}
          />
        </View>
        <CartFilters
          filterRef={filterRef}
          key={'extendedCart'}
          data={productSearchResponse?.data?.products}
          handleKeyEnter={handleKeyEnter}
          renderSearchCard={renderSearchCard}
          showSearchCard={showSearchCard}
          viewColor={theme.table.linearGradient.primary}
          placeholderText={'Search by PO number, SKU, Product title'}
          title={'products'}
          getSearch={(text) => setSearchKey(text)}
        />
        <View style={styles.zIndexNeg}>
          <CartTabs
            variant="separated"
            uploadOrders={uploadOrders.length}
            emailOrders={emailOrders.length}
            selected={selectedTab}
            onChangeTab={onChangeTab}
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
            orderData={
              selectedTab === 0
                ? manualOrders
                : selectedTab === 1
                ? uploadOrders
                : emailOrders
            }
            sort={sort}
            setSort={setSort}
            selectedTab={selectedTab}
            selectedIds={selectedIds}
            setSelectedIds={setSelectedIds}
            expandedId={expandedId}
            setExpandedId={setExpandedId}
            filterRef={filterRef}
            getGroupedLineData={getGroupedLineData}
            poFileId={poFileId}
          />
        </View>
      </ScrollView>
      <ToastComponent />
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
