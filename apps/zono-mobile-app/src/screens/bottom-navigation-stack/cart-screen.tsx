import React, { Ref, forwardRef, useMemo } from 'react';
import { BottomNavigationStackNavProps } from '../../navigation';
import { View } from 'react-native';
import {
  AnimatedSearchBar,
  BlurBackground,
  CartsScreenHeader,
  CheckoutModal,
  CongratulationsCartModal,
  EmailOrderView,
  ImportSourceEnum,
  ManualOrderView,
  OrderDetailsCheckoutModal,
  ProductsInfoCard,
  Route,
  SceneMap,
  SearchView,
  SortDirection,
  Strings,
  Toast,
  TabView,
  UploadOrderView,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import BottomSheet, { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  POLineData,
  ProductVariants,
  RecentSearchTypes,
  dispatch,
  getActivePoOrderFiles,
  getActivePoOrderSummary,
  getSelectedPrincipalAccount,
  getTabsCurrentIndex,
  store,
  updateSearchKey,
  useAppSelector,
  useCheckoutOrdersMutation,
  useDeleteFromActiveOrderMutation,
  useGetProductsList,
  useGetProductsListMutation,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { useFocusEffect } from '@react-navigation/native';

const SAFE_MARGINS = 24;

export const CartScreen: React.FC<
  BottomNavigationStackNavProps<'CartScreen'>
> = ({ navigation, route }) => {
  const [refreshing, setRefreshing] = React.useState(false);

  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const cartData = getActivePoOrderFiles(store.getState());
  const cartSummary = getActivePoOrderSummary(store.getState());
  const [deleteManualOrder, manualOrderDeleteResponse] =
    useDeleteFromActiveOrderMutation();
  const [checkout, checkoutResponse] = useCheckoutOrdersMutation();
  const selectedTab = useAppSelector(getTabsCurrentIndex);

  const [modalVisibility, setModalVisiblity] = React.useState({
    visible: false,
    deleteModal: false,
  });
  const [selectedPos, setSelectedPos] = React.useState<string[]>([]);
  const [deleteLines, setDeleteLines] = React.useState<POLineData[]>([]);

  const orderDetailsCheckouModalRef = React.useRef<BottomSheet>(null);
  const congratulationsCartModalRef = React.useRef<BottomSheetModal>(null);
  const searchModalRef = React.useRef<BottomSheetModal>(null);
  const showOrderDetailsCheckOutModal = () => {
    orderDetailsCheckouModalRef?.current?.expand();
  };
  const hideOrderDetailsCheckOutModal = () => {
    orderDetailsCheckouModalRef.current.close();
  };
  const showCongratulationsCartModal = () => {
    congratulationsCartModalRef?.current?.present();
  };
  const hideCongratulationsCartModal = () => {
    congratulationsCartModalRef?.current?.dismiss();
  };

  const showSearchModal = () => {
    searchModalRef?.current?.present();
  };

  const orderType = {
    [ImportSourceEnum.MANUAL]: Strings.MANUAL_ORDER,
    [ImportSourceEnum.UPLOAD]: Strings.UPLOAD_ORDER,
    [ImportSourceEnum.EMAIL]: Strings.EMAIL_ORDER,
  };

  useFocusEffect(
    React.useCallback(() => {
      showOrderDetailsCheckOutModal();
    }, [])
  );

  const onNavigationToPoDetails = (id: string) => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.CART_STACK, {
      screen: ZONOAPPROUTES.PO_DETAILS_SCREEN,
      params: { id: id },
    });
  };

  const navigateToOrders = () => {
    navigation.navigate(ZONOAPPROUTES.ORDERS_SCREEN);
    hideCongratulationsCartModal();
  };

  const skuCount = useMemo(() => {
    if (selectedTab === 0) {
      return cartData?.find((x) => x.importSource === ImportSourceEnum.MANUAL)
        ?.lines?.length;
    } else {
      return cartData
        ?.filter((x) => selectedPos.includes(x.id))
        ?.reduce(
          (count, item) =>
            count + item?.lines?.filter((line) => line.quantity > 0)?.length,
          0
        );
    }
  }, [cartData, selectedPos, selectedTab]);

  const onManualDelete = () => {
    deleteManualOrder({
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
      customerId: selectedPrincipal?.inviteId,
      lines: deleteLines?.map((x) => ({
        orderId: x?.orderId,
        orderLineId: x?.orderLineId,
      })),
    });
  };

  const onDeletePress = (data: POLineData[]) => {
    setDeleteLines(data);
    setModalVisiblity({ visible: true, deleteModal: true });
  };

  const onCheckout = () => {
    if (selectedPrincipal) {
      checkout({
        sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
        customerId: selectedPrincipal?.inviteId,
        poFileIds: selectedPos,
      });
    }
  };

  React.useEffect(() => {
    if (checkoutResponse?.isSuccess && checkoutResponse.data) {
      setModalVisiblity((prev) => {
        return { ...prev, visible: false };
      });
      hideOrderDetailsCheckOutModal();
      showCongratulationsCartModal();
    }
  }, [checkoutResponse]);

  React.useEffect(() => {
    if (
      manualOrderDeleteResponse?.isSuccess &&
      manualOrderDeleteResponse?.data
    ) {
      setModalVisiblity((prev) => {
        return { ...prev, visible: false };
      });
      setDeleteLines([]);
    }
  }, [manualOrderDeleteResponse]);

  const belowTabBarComponent = () => {
    return <CartsScreenHeader onPressSearch={showSearchModal} />;
  };

  const FirstRoute = () => (
    <ManualOrderView
      cartData={cartData}
      onDeletePress={onDeletePress}
      refreshing={refreshing}
      setRefreshing={setRefreshing}
    />
  );

  const SecondRoute = () => (
    <UploadOrderView
      cartData={cartData}
      onPressNavigation={onNavigationToPoDetails}
      selectedPos={selectedPos}
      setSelectedPos={setSelectedPos}
      refreshing={refreshing}
      setRefreshing={setRefreshing}
    />
  );

  const ThirdRoute = () => (
    <EmailOrderView
      cartData={cartData}
      onPressNavigation={onNavigationToPoDetails}
      selectedPos={selectedPos}
      setSelectedPos={setSelectedPos}
      refreshing={refreshing}
      setRefreshing={setRefreshing}
    />
  );

  const renderScene = SceneMap({
    first: FirstRoute,
    second: SecondRoute,
    third: ThirdRoute,
  });

  const sceneList: Route[] = [
    { key: 'first', title: Strings.MANUAL_ORDER },
    { key: 'second', title: Strings.UPLOAD_ORDER },
    { key: 'third', title: Strings.EMAIL_ORDER },
  ];

  return (
    <React.Fragment>
      <TabView
        SceneList={sceneList}
        renderScene={renderScene}
        tabBarConfig={{
          height: 32,
          safeMargins: SAFE_MARGINS,
          tabsTextColor: colors['lightTheme'].grey,
          tabSliderTextColor: colors['lightTheme'].textTertiary,
          tabViewBackgroundColor: colors['lightTheme'].secondary,
          tabSliderBackgroundColor: colors['lightTheme'].crayolaBlue,
          showBack: true,
          belowTabBarComponent,
          tabContainerStyle: [globalStyles.mV12],
        }}
        bottomInsets={route?.params?.bottomInsets + 100}
      />
      <CheckoutModal
        isVisible={modalVisibility?.visible}
        variant={modalVisibility?.deleteModal ? 'delete' : 'success'}
        cancelButtonOnPress={() => {
          setModalVisiblity((prev) => {
            return { ...prev, visible: false };
          });
        }}
        primaryButtonOnPress={() => {
          if (modalVisibility?.deleteModal) onManualDelete();
          else onCheckout();
        }}
        isLoading={
          modalVisibility?.deleteModal
            ? manualOrderDeleteResponse?.isLoading
            : checkoutResponse?.isLoading
        }
        skuCount={modalVisibility?.deleteModal ? deleteLines.length : skuCount}
        importSource={Object.keys(orderType)[selectedTab]}
        selectedOrdersCount={selectedPos?.length}
      />
      <CongratulationsCartModal
        ordersCount={checkoutResponse?.data?.orders?.length}
        ref={congratulationsCartModalRef}
        navigateToOrders={navigateToOrders}
      />
      <OrderDetailsCheckoutModal
        ref={orderDetailsCheckouModalRef}
        onPress={() => {
          setModalVisiblity({ visible: true, deleteModal: false });
        }}
        orderSummary={cartSummary}
        disableCheckout={
          selectedTab === 0
            ? _.isEmpty(
                cartData?.find(
                  (x) => x.importSource === ImportSourceEnum.MANUAL
                )?.lines
              )
            : _.isEmpty(selectedPos)
        }
      />
      <SearchBottomSheetModal />
      <Toast />
    </React.Fragment>
  );
};

interface SearchBottomSheetModalProps {}

export const SearchBottomSheetModal = forwardRef(
  (props: SearchBottomSheetModalProps, ref: Ref<BottomSheetModal>) => {
    const snapPoints = React.useMemo(() => ['97%'], []);
    const closeSearchModal = () => {
      ref?.current?.close();
    };

    const [fetchProducts, fetchProductsResponse] = useGetProductsListMutation();
    const { productsData } = useGetProductsList({
      fetchProducts,
      fetchProductsResponse,
      pageNo: 1,
      sortBy: '',
      sortDirection: SortDirection.ASCENDING,
      resetPageNo: () => {},
    });

    return (
      <BottomSheetModal
        index={0}
        ref={ref}
        snapPoints={snapPoints}
        enablePanDownToClose={false}
        backdropComponent={() => <BlurBackground />}
        handleComponent={null}
      >
        <View
          style={[
            { backgroundColor: colors['lightTheme'].midnightBlue },
            globalStyles.bottomBorderR12,
            globalStyles.pT10,
          ]}
        >
          <AnimatedSearchBar
            recentSearchType={RecentSearchTypes.CART}
            onPress={() => {
              dispatch(updateSearchKey(''));
              closeSearchModal();
            }}
            placeholder={Strings.SEARCH_BY_PO_SKU_PRODUCT}
          />
        </View>
        <SearchView<ProductVariants>
          recentSearchType={RecentSearchTypes.CART}
          searchedResponseItems={productsData}
          isLoading={false}
          searchListElement={(item) => {
            return (
              <ProductsInfoCard
                onPress={(id) => {
                  //@ts-ignore
                  navigation.navigate(ZONOAPPROUTES.CART_STACK, {
                    screen: ZONOAPPROUTES.PRODUCT_DETAILS_SCREEN,
                    params: { id: item.id },
                  });
                }}
                item={item}
              />
            );
          }}
        />
      </BottomSheetModal>
    );
  }
);
