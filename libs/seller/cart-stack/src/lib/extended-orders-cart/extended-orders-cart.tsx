import {
  CartPOFileDisplayData,
  POLineData,
  PoFile,
  cartSummary,
  closeCartModal,
  closeExtendedCartModal,
  dispatch,
  getExtendedCartState,
  getPrincipalWorkspaceDetails,
  getSelectedCartTab,
  getSelectedCustomerDetails,
  updateCartTab,
  updatePOFile,
  useAppSelector,
  useGetCfaProductsListMutation,
  useGetProductsListMutation,
  useGetTrackPODetailsMutation,
  OrderImportSourceEnum,
} from '@zonofi/seller-rtk-store';
import React, {
  useContext,
  useState,
  useRef,
  useCallback,
  useMemo,
  useEffect,
} from 'react';
import { ThemeContext, highlight } from '@zonofi/shared';
import { View, ScrollView } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import EStyleSheet from 'react-native-extended-stylesheet';
import CartSummary from '../cart-summary/cart-summary';
import CartAccordian from '../cart-accordian/cart-accordian';
import CartFilters from '../cart-filters/cart-filters';
import CartTabs from '../cart-tabs/cart-tabs';
import { Modal } from 'react-bootstrap';
import CartHeader from '../cart-header/cart-header';
import { ProductSearchCard } from '@zonofi/commerce-products-stack';
import { ToastComponent } from '@zonofi/seller-design-system';
import { useGetCurrentChannelData } from '@zonofi/chats-common';

/* eslint-disable-next-line */
export interface ExtendedOrdersCartProps {
  cartData: PoFile[];
  cartsummary?: cartSummary;
  getGroupedLineData: (
    lines: POLineData[],
    segment: string,
    cartType: 'unified' | 'mini',
    poFileId: string,
    poFile: PoFile
  ) => { id: string; name: string; subRows: CartPOFileDisplayData[] }[];
  cfaUpdatedPoFileId: string;
  setCfaUpdatedPoFileId: (val: string) => any;
}

export const ExtendedOrdersCart: React.FC<ExtendedOrdersCartProps> = ({
  cartData,
  cartsummary,
  getGroupedLineData,
  cfaUpdatedPoFileId,
  setCfaUpdatedPoFileId,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const filterRef = useRef();
  const showModal = useAppSelector(getExtendedCartState);
  const closeCart = () => {
    dispatch(closeExtendedCartModal());
    dispatch(closeCartModal());
  };
  const selectedChannel = useGetCurrentChannelData();
  const [productSearch, productSearchResponse] = useGetProductsListMutation();
  const [cfaProductSearch, cfaProductSearchResponse] =
    useGetCfaProductsListMutation();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const cfaView = selectedPrincipal?.isCfa;
  const selectedTab = useAppSelector(getSelectedCartTab);

  const [searchKey, setSearchKey] = useState('');
  const [expandedId, setExpandedId] = useState<number[]>([]);
  const [sort, setSort] = useState<{ by: string; direction: string }>({
    by: '',
    direction: 'ASC',
  });

  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const manualOrders = useMemo(
    () =>
      cartData.filter((x) => x.importSource === OrderImportSourceEnum.MANUAL),
    [cartData]
  );

  const uploadOrders = useMemo(() => {
    const uploadData = cartData.filter(
      (x) => x.importSource === OrderImportSourceEnum.UPLOAD
    );
    return uploadData.sort((a, b) => {
      return b.uploadedDate.localeCompare(a.uploadedDate);
    });
  }, [cartData]);

  const emailOrders = useMemo(() => {
    const emailData = cartData.filter(
      (x) => x.importSource === OrderImportSourceEnum.EMAIL
    );
    return emailData.sort((a, b) => {
      return b.uploadedDate.localeCompare(a.uploadedDate);
    });
  }, [cartData]);

  const dterpOrders = useMemo(() => {
    const dterpData = cartData.filter(
      (x) =>
        x.importSource === OrderImportSourceEnum.DTERP ||
        x.importSource === OrderImportSourceEnum.WHATSAPP
    );
    return dterpData.sort((a, b) => {
      return b.uploadedDate.localeCompare(a.uploadedDate);
    });
  }, [cartData]);

  const getOrderData = useCallback(() => {
    if (selectedTab === OrderImportSourceEnum.MANUAL) return manualOrders;
    if (selectedTab === OrderImportSourceEnum.UPLOAD) return uploadOrders;
    if (selectedTab === OrderImportSourceEnum.DTERP) return dterpOrders;
    return emailOrders;
  }, [selectedTab, cartData]);

  React.useMemo(() => {
    const manualOrdersData = cartData?.filter(
      (x) => x.importSource === OrderImportSourceEnum.MANUAL
    );
    if (manualOrdersData && selectedTab === OrderImportSourceEnum.MANUAL) {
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
        selectedId={item?.productVariants[0]?.id}
        data={item?.productVariants[0]}
        searchAndAdd={true}
      />
    );
  };

  const getProductSearch = (eventType: string) => {
    const params = {
      workspaceId: selectedPrincipal?.sellerId,
      params: {
        pageNo: 1,
        pageSize: 40,
        customerId:
          selectedCustomer?.id ||
          selectedPrincipal?.inviteId ||
          selectedChannel?.customerId,
      },
      body: {
        searchKey: searchKey,
        includeFacets: true,
        includeDivisions: true,
        includeCollections: true,
        includeCFAs: true,
        ...(cfaView
          ? { customerId: selectedCustomer?.id || selectedChannel?.customerId }
          : {}),
      },
      dispatchFilter: true,
    };

    if (eventType === 'searchTerm' && searchKey) {
      const productSearchFunc = cfaView ? cfaProductSearch : productSearch;
      productSearchFunc(params);
    }
  };

  React.useEffect(() => {
    if (searchKey) {
      getProductSearch('searchTerm');
    }
  }, [searchKey]);

  const [fetchPOFileDetails, responsePOFileDetails] =
    useGetTrackPODetailsMutation();

  const expandItem = (values: number[], poFileId?: string) => {
    if (poFileId) {
      fetchPOFileDetails({
        workspaceId: selectedPrincipal.sellerId,
        body: {
          pofileId: poFileId,
          includeInCartItemsOnly: true,
          includePromotion: true,
        },
      });
      setCfaUpdatedPoFileId('');
    } else if (
      selectedTab !== OrderImportSourceEnum.MANUAL &&
      values?.length &&
      cartData?.length
    ) {
      const selectedTabCartData =
        selectedTab === OrderImportSourceEnum.UPLOAD
          ? uploadOrders
          : selectedTab === OrderImportSourceEnum.EMAIL
          ? emailOrders
          : dterpOrders;

      if (selectedTabCartData[values[0]]) {
        fetchPOFileDetails({
          workspaceId: selectedPrincipal.sellerId,
          body: {
            pofileId: selectedTabCartData[values[0]]?.id,
            includeInCartItemsOnly: true,
            includePromotion: true,
          },
        });
      }
      setExpandedId(values);
    } else {
      setExpandedId(values);
    }
  };

  React.useEffect(() => {
    if (
      responsePOFileDetails.isSuccess &&
      Object.keys(responsePOFileDetails?.data).length !== 0
    ) {
      dispatch(updatePOFile({ response: responsePOFileDetails.data }));
    }
  }, [responsePOFileDetails]);

  useEffect(() => {
    if (cfaUpdatedPoFileId?.length) {
      expandItem([], cfaUpdatedPoFileId);
    }
  }, [cfaUpdatedPoFileId]);

  const onChangeTab = (tab: OrderImportSourceEnum) => {
    dispatch(updateCartTab(tab));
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
        zIndex: 99,
      }}
    >
      <ScrollView
        style={[
          styles.container,
          { backgroundColor: theme.linearGradient.secondary },
        ]}
      >
        <CartHeader cartType="unified" />
        <CartSummary
          cartType="unified"
          summary={cartsummary}
          selectedIds={selectedIds}
          orderType={selectedTab}
          orderData={getOrderData()}
          postCheckout={() => {
            setSelectedIds([]);
            setExpandedId([]);
          }}
        />
        <CartFilters
          filterRef={filterRef}
          key={'extendedCart'}
          data={
            cfaView
              ? cfaProductSearchResponse?.data?.products
              : productSearchResponse?.data?.products
          }
          renderSearchCard={renderSearchCard}
          getSearch={(text) => setSearchKey(text)}
        />
        {/* {isPharmConnect && ( */}
        <View style={styles.zIndexNeg}>
          <CartTabs
            variant="separated"
            uploadOrders={uploadOrders.length}
            emailOrders={emailOrders.length}
            dterpOrders={dterpOrders.length}
            onChangeTab={onChangeTab}
          />
        </View>
        {/* )} */}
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
              selectedTab === OrderImportSourceEnum.MANUAL
                ? manualOrders
                : selectedTab === OrderImportSourceEnum.UPLOAD
                ? uploadOrders
                : selectedTab === OrderImportSourceEnum.EMAIL
                ? emailOrders
                : dterpOrders
            }
            sort={sort}
            setSort={setSort}
            selectedIds={selectedIds}
            setSelectedIds={setSelectedIds}
            expandedId={expandedId}
            setExpandedId={expandItem}
            filterRef={filterRef}
            getGroupedLineData={getGroupedLineData}
            isDetailsLoading={responsePOFileDetails.isLoading}
          />
        </View>
      </ScrollView>
      <ToastComponent />
    </Modal>
  );
};

const styles = EStyleSheet.create({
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
