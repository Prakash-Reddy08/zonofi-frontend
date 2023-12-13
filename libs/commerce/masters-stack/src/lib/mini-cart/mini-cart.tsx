import { SVGS } from '@zonofi/commerce-design-system';
import {
  CartPOFileDisplayData,
  MappingEventResponse,
  POLineData,
  PoFile,
  PoSummary,
  cartSummary,
  dispatch,
  getCartModalState,
  getPrincipalWorkspaceDetails,
  getSelectedCartTab,
  getSelectedCustomerDetails,
  getToken,
  toggleCartModal,
  toggleExtendedCartModal,
  updateCartTab,
  updatePOFile,
  useAppSelector,
  useGetCfaProductsListMutation,
  useGetProductsListMutation,
  useGetTrackPODetailsMutation,
  useLazyListCartQuery,
} from '@zonofi/seller-rtk-store';
import React, {
  useContext,
  useState,
  useRef,
  useMemo,
  useCallback,
} from 'react';
import {
  OrderImportSourceEnum,
  ThemeContext,
  colors,
  getConfigValue,
  highlight,
} from '@zonofi/shared';
import {
  StyleSheet,
  TouchableOpacity,
  View,
  Dimensions,
  ScrollView,
} from 'react-native';
import CartSummary from '../cart-summary/cart-summary';
import _, { isNumber } from 'lodash';
import CartFilters from '../cart-filters/cart-filters';
import CartTabs from '../cart-tabs/cart-tabs';
import { Modal } from 'react-bootstrap';
import CartHeader from '../cart-header/cart-header';
import { Divider } from 'react-native-paper';
import MiniCartAccordion from '../mini-cart-accordion/mini-cart-accordion';
import CheckoutButton from '../checkout-button/checkout-button';
import ProductSearchCard from '../product-search-card/product-search-card';
import { ToastComponent } from '@zonofi/seller-design-system';
import { fetchEventSource } from '@microsoft/fetch-event-source';

/* eslint-disable-next-line */
export interface MiniCartProps {
  cartData: PoFile[];
  cartsummary?: cartSummary;
  getGroupedLineData: (
    lines: POLineData[],
    segment: string,
    cartType: 'unified' | 'mini',
    poFileId: string,
    poFile: PoFile
  ) => { id: string; name: string; subRows: CartPOFileDisplayData[] }[];
}

export const MiniCart: React.FC<MiniCartProps> = ({
  cartData,
  cartsummary,
  getGroupedLineData,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const filterRef = useRef();
  const showModal = useAppSelector(getCartModalState);
  const closeCart = () => {
    setExpandedId([]);
    setSelectedIds([]);
    dispatch(toggleCartModal());
  };
  const [productSearch, productSearchResponse] = useGetProductsListMutation();
  const [fetchPOFile] = useLazyListCartQuery();
  const [cfaProductSearch, cfaProductSearchResponse] =
    useGetCfaProductsListMutation();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const cfaView = selectedPrincipal?.isCfa;
  const openExtended = () => {
    fetchPOFile({
      workspaceId: selectedPrincipal.sellerId,
      body: {
        customerId: selectedPrincipal.inviteId || selectedCustomer?.id,
        includeActiveOrders: true,
        includeSummary: true,
      },
    });
    dispatch(toggleExtendedCartModal());
  };
  const selectedTab = useAppSelector(getSelectedCartTab);
  const accessToken = useAppSelector(getToken);

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [expandedId, setExpandedId] = useState<number[]>([]);
  const [searchKey, setSearchKey] = useState('');

  const [selectedPoFile, setSelectedPoFile] = useState<PoFile>();

  const getProductSearch = (eventType: string) => {
    const params = {
      workspaceId: selectedPrincipal?.sellerId,
      params: {
        pageNo: 1,
        pageSize: 40,
        customerId: selectedCustomer?.id || selectedPrincipal?.inviteId,
      },
      body: {
        searchKey: searchKey,
        includeFacets: true,
        includeDivisions: true,
        includeCollections: true,
        includeCFAs: true,
        ...(cfaView ? { customerId: selectedCustomer?.id } : {}),
      },
      dispatchFilter: true,
    };
    if (eventType === 'searchTerm') {
      const productSearchFunc = cfaView ? cfaProductSearch : productSearch;
      productSearchFunc(params);
    }
  };

  React.useEffect(() => {
    if (searchKey) {
      getProductSearch('searchTerm');
    }
  }, [searchKey]);

  const { width, height } = Dimensions.get('window');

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
      (x) => x.importSource === OrderImportSourceEnum.DTERP
    );
    return dterpData.sort((a, b) => {
      return b.uploadedDate.localeCompare(a.uploadedDate);
    });
  }, [cartData]);

  const renderSearchCard = (item: any, searchKey: string) => {
    return (
      <ProductSearchCard
        key={'minCart'}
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

  React.useMemo(() => {
    const manualOrdersData = cartData?.filter(
      (x) => x.importSource === OrderImportSourceEnum.MANUAL
    );
    if (manualOrdersData && selectedTab === OrderImportSourceEnum.MANUAL) {
      setSelectedIds(manualOrdersData?.map((x) => x.id));
    }
  }, [selectedTab, cartData]);

  const getOrderData = useCallback(() => {
    if (selectedTab === OrderImportSourceEnum.MANUAL) return manualOrders;
    if (selectedTab === OrderImportSourceEnum.UPLOAD) return uploadOrders;
    if (selectedTab === OrderImportSourceEnum.DTERP) return dterpOrders;
    return emailOrders;
  }, [selectedTab, cartData]);

  const onChangeTab = (tab: OrderImportSourceEnum) => {
    dispatch(updateCartTab(tab));
    setSelectedIds([]);
    setExpandedId([]);
  };

  const [fetchPOFileDetails, responsePOFileDetails] =
    useGetTrackPODetailsMutation();

  const expandItem = (values: number[]) => {
    if (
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

      if (
        selectedTabCartData[values[0]] &&
        !selectedTabCartData[values[0]]?.lines
      ) {
        setSelectedPoFile(selectedTabCartData[values[0]]);
        fetchPOFileDetails({
          workspaceId: selectedPrincipal.sellerId,
          body: {
            pofileId: selectedTabCartData[values[0]]?.id,
            includeInCartItemsOnly: true,
            includePromotion: true,
          },
        });
      }
    }
    setExpandedId(values);
  };

  React.useEffect(() => {
    let ctrl = new AbortController();
    if (
      responsePOFileDetails.isSuccess &&
      Object.keys(responsePOFileDetails?.data).length !== 0 &&
      selectedPoFile
    ) {
      dispatch(updatePOFile({ response: responsePOFileDetails.data }));

      const fetchData = async () => {
        await fetchEventSource(
          getConfigValue('API_ENDPOINT') + 'communication/listen',
          {
            headers: {
              Accept: 'text/event-stream',
              Authorization: 'Bearer ' + accessToken,
            },
            signal: ctrl.signal,
            onopen: async (res) => {
              console.log('res: ', res);
              const contentType = res.headers.get('content-type');
              console.log('contentType: ', contentType);
              if (!contentType && !contentType?.includes('text/event-stream')) {
                console.log('Content type is not event stream');
                console.log('aborting connection');
                ctrl.abort();
              }
            },
            onmessage(event) {
              console.log('event: ', event);
              console.log('event.data: ', event?.data);
              if (!event?.data?.length) {
                return;
              }
              const eventData: MappingEventResponse = JSON.parse(event?.data);
              console.log(eventData?.data);
              if (eventData && eventData?.entityType === 'poFile') {
                eventData?.data?.forEach((obj) => {
                  console.log('obj: ', obj);
                });
              }
            },
            onclose() {
              console.log('Connection closed by the server');
              console.log('aborting connection');
              ctrl.abort();
              // New instance of ctrl will discard the earlier connection completely
              ctrl = new AbortController();
            },
            onerror(err) {
              console.log('There was an error from server', err);
              throw err;
            },
          }
        );
      };
      try {
        fetchData();
      } catch (error) {
        console.log('error: ', error);
        console.log('aborting connection');
        ctrl.abort();
      }
    }
    return () => {
      console.log('aborting connection');
      ctrl.abort();
    };
  }, [responsePOFileDetails]);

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
          <View style={{ paddingHorizontal: 20, paddingVertical: 10 }}>
            <CartHeader cartType="mini" />
          </View>
          <Divider style={styles.divider} />
          <View style={{ paddingHorizontal: 10 }}>
            <CartSummary
              cartType="mini"
              summary={cartsummary}
              postCheckout={() => {
                setExpandedId([]);
                setSelectedIds([]);
              }}
            />
          </View>
          <Divider style={styles.divider} />
          <View style={styles.paddingH20}>
            <CartFilters
              filterRef={filterRef}
              key={'miniCart'}
              data={
                cfaView
                  ? cfaProductSearchResponse?.data?.products
                  : productSearchResponse?.data?.products
              }
              renderSearchCard={renderSearchCard}
              getSearch={(text) => setSearchKey(text)}
            />
          </View>
          <Divider style={[styles.divider, styles.zIndexNeg]} />
          <View style={styles.zIndexNeg}>
            <CartTabs
              variant="continuous"
              uploadOrders={uploadOrders.length}
              emailOrders={emailOrders.length}
              dterpOrders={dterpOrders.length}
              onChangeTab={onChangeTab}
            />
          </View>
          <Divider style={[styles.divider, styles.zIndexNeg]} />
        </View>
        <ScrollView
          style={styles.zIndexNeg}
          nestedScrollEnabled={true}
          scrollEnabled={true}
          bounces={false}
          contentContainerStyle={{ flex: 1 }}
        >
          <MiniCartAccordion
            orderData={
              selectedTab === OrderImportSourceEnum.MANUAL
                ? manualOrders
                : selectedTab === OrderImportSourceEnum.UPLOAD
                ? uploadOrders
                : selectedTab === OrderImportSourceEnum.EMAIL
                ? emailOrders
                : dterpOrders
            }
            selectedIds={selectedIds}
            setSelectedIds={setSelectedIds}
            expandedId={expandedId}
            setExpandedId={expandItem}
            filterRef={filterRef}
            getGroupedLineData={getGroupedLineData}
            isLoadingDetails={responsePOFileDetails?.isLoading}
          />
        </ScrollView>
        <View style={styles.paddingH20}>
          <CheckoutButton
            orderData={getOrderData()}
            postCheckout={() => {
              setExpandedId([]);
              setSelectedIds([]);
            }}
            orderType={selectedTab}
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
      <ToastComponent />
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
