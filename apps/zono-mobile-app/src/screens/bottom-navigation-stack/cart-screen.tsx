import React, { useMemo } from 'react';
import { BottomNavigationStackNavProps } from '../../navigation';
import { ActivityIndicator, View } from 'react-native';
import {
  ACTUAL_WIDTH,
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
import { useSharedValue } from 'react-native-reanimated';
import BottomSheet, { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  POLineData,
  ProductVariants,
  RecentSearchTypes,
  dispatch,
  getSelectedPrincipalAccount,
  updateSearchKey,
  useAppSelector,
  useCheckoutOrdersMutation,
  useDeleteFromActiveOrderMutation,
  useGetProductsList,
  useGetProductsListMutation,
  useLazyListCartQuery,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { useFocusEffect } from '@react-navigation/native';

const SAFE_MARGINS = 24;
const WIDTH = ACTUAL_WIDTH - SAFE_MARGINS;
enum VIEWS {
  MAIN = 'main',
  SEARCH = 'search',
}
export const CartScreen: React.FC<
  BottomNavigationStackNavProps<'CartScreen'>
> = ({ navigation, route }) => {
  const [refreshing, setRefreshing] = React.useState(false);

  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [fetchProducts, fetchProductsResponse] = useGetProductsListMutation();
  const { productsData } = useGetProductsList({
    fetchProducts,
    fetchProductsResponse,
    pageNo: 1,
    sortBy: '',
    sortDirection: SortDirection.ASCENDING,
    resetPageNo: () => {},
  });
  const [fetch, response] = useLazyListCartQuery();
  const [deleteManualOrder, manualOrderDeleteResponse] =
    useDeleteFromActiveOrderMutation();
  const [checkout, checkoutResponse] = useCheckoutOrdersMutation();

  const [selectedTab, setSelectedTab] = React.useState(0);
  const [swap, setSwap] = React.useState(VIEWS.MAIN);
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

  const closeSearchModal = () => {
    searchModalRef?.current?.close();
  };

  const sliderRef = React.useRef(null);
  const orderType = {
    [ImportSourceEnum.MANUAL]: Strings.MANUAL_ORDER,
    [ImportSourceEnum.UPLOAD]: Strings.UPLOAD_ORDER,
    [ImportSourceEnum.EMAIL]: Strings.EMAIL_ORDER,
  };

  const getCartList = () => {
    const customerId = selectedPrincipal?.inviteId;
    if (
      !_.isNil(customerId) &&
      !_.isNil(selectedPrincipal?.principalWorkspaceId)
    ) {
      fetch({
        workspaceId: selectedPrincipal?.principalWorkspaceId,
        body: {
          customerId,
          includeActiveOrders: true,
          includeSummary: true,
        },
      });
    }
  };

  React.useEffect(() => {
    if (refreshing) {
      getCartList();
    }
  }, [refreshing]);

  React.useEffect(() => {
    getCartList();
  }, [selectedPrincipal]);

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

  const cartData = response.currentData?.files;

  const onChangeTab = (index: number) => {
    setSelectedTab(index);
    setSelectedPos([]);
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

  const FirstRoute = () =>
    response.isFetching ? (
      <ActivityIndicator />
    ) : (
      <ManualOrderView
        cartData={cartData}
        onDeletePress={onDeletePress}
        refreshing={refreshing}
        setRefreshing={setRefreshing}
      />
    );

  const SecondRoute = () =>
    response.isFetching ? (
      <ActivityIndicator />
    ) : (
      <UploadOrderView
        cartData={cartData}
        onPressNavigation={onNavigationToPoDetails}
        selectedPos={selectedPos}
        setSelectedPos={setSelectedPos}
        refreshing={refreshing}
        setRefreshing={setRefreshing}
      />
    );

  const ThirdRoute = () =>
    response.isFetching ? (
      <ActivityIndicator />
    ) : (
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

  const snapPoints = React.useMemo(() => ['97%'], []);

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
        bottomInsets={route?.params?.bottomInsets}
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
        orderSummary={response?.currentData?.summary}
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
      <BottomSheetModal
        index={0}
        ref={searchModalRef}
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
      <Toast />
    </React.Fragment>
  );
};
