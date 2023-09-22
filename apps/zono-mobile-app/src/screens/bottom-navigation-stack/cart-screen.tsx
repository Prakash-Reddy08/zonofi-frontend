import React, { useMemo, useState } from 'react';
import { BottomNavigationStackNavProps } from '../../navigation';
import { ActivityIndicator, View } from 'react-native';
import {
  ACTUAL_WIDTH,
  AnimatedSearchBar,
  CartsScreenHeader,
  CheckoutModal,
  CongratulationsCartModal,
  EmailOrderView,
  ImportSourceEnum,
  ManualOrderView,
  OrderDetailsCheckoutModal,
  PoFileTemplateStatus,
  ProductsInfoCard,
  ScrollCarousel,
  SearchView,
  SectionSliderAll,
  SortDirection,
  Strings,
  UploadOrderView,
  ZONOAPPROUTES,
  colors,
  getSliderSelectedWidth,
  globalStyles,
} from '@zonofi/zono-app';
import { useSharedValue, withSpring } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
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
  useGetProductsList,
  useGetProductsListMutation,
  useLazyListCartQuery,
  useUpdateActiveOrderItemMutation,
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
  const x = useSharedValue(0);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [fetchProducts, fetchProductsResponse] = useGetProductsListMutation();
  const { productsData } = useGetProductsList({
    fetchProducts,
    fetchProductsResponse,
    pageNo: 1,
    sortBy: '',
    sortDirection: SortDirection.ASCENDING,
  });
  const [fetch, response] = useLazyListCartQuery();
  const [deleteManualOrder, manualOrderDeleteResponse] =
    useUpdateActiveOrderItemMutation();
  const [checkout, checkoutResponse] = useCheckoutOrdersMutation();

  const [selectedTab, setSelectedTab] = React.useState(0);
  const [swap, setSwap] = React.useState(VIEWS.MAIN);
  const [modalVisibility, setModalVisiblity] = useState({
    visible: false,
    deleteModal: false,
  });
  const [selectedPos, setSelectedPos] = React.useState<string[]>([]);
  const [deleteLines, setDeleteLines] = React.useState<POLineData[]>([]);

  const orderDetailsCheckouModalRef = React.useRef<BottomSheet>(null);
  const congratulationsCartModalRef = React.useRef<BottomSheetModal>(null);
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
  const sliderRef = React.useRef(null);
  const orderType = {
    [ImportSourceEnum.MANUAL]: Strings.MANUAL_ORDER,
    [ImportSourceEnum.UPLOAD]: Strings.UPLOAD_ORDER,
    [ImportSourceEnum.EMAIL]: Strings.EMAIL_ORDER,
  };

  const measurements = getSliderSelectedWidth(
    SAFE_MARGINS,
    Object.values(orderType).length
  );
  const onNextClick = (index: number) => {
    sliderRef?.current?.scrollTo({
      x: ACTUAL_WIDTH * index,
      y: 0,
      animated: true,
    });
    setSelectedTab(index);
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
    getCartList();
  }, [selectedPrincipal]);

  useFocusEffect(
    React.useCallback(() => {
      showOrderDetailsCheckOutModal();
    }, [])
  );

  React.useEffect(() => {
    if (swap === VIEWS.MAIN) {
      showOrderDetailsCheckOutModal();
    } else {
      hideOrderDetailsCheckOutModal();
    }
  }, [swap]);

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
      body: {
        customerId: selectedPrincipal?.inviteId,
        sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
        source: ImportSourceEnum.MANUAL,
        lines: deleteLines?.flatMap((x) => ({
          productVariantId: x?.productVariantId,
          quantity: 0,
        })),
      },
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

  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        {
          backgroundColor: colors['lightTheme'].tertiary,
          marginBottom: route?.params?.bottomInsets
            ? route.params.bottomInsets
            : 0,
        },
      ]}
    >
      <View
        style={[
          { backgroundColor: colors['lightTheme'].midnightBlue },
          globalStyles.bottomBorderR12,
        ]}
      >
        {swap === VIEWS.MAIN && (
          <CartsScreenHeader
            onPressSearch={() => {
              setSwap(VIEWS.SEARCH);
            }}
          />
        )}
        {swap === VIEWS.SEARCH && (
          <AnimatedSearchBar
            recentSearchType={RecentSearchTypes.CART}
            onPress={() => {
              dispatch(updateSearchKey(''));
              setSwap(VIEWS.MAIN);
            }}
            placeholder={Strings.SEARCH_BY_PO_SKU_PRODUCT}
          />
        )}
      </View>
      {swap === VIEWS.MAIN ? (
        <View>
          <View style={[globalStyles.alignSelfCenter]}>
            <SectionSliderAll
              sharedValue={x}
              sideEffects={onNextClick}
              height={32}
              safeMargins={SAFE_MARGINS}
              texts={Object.values(orderType)}
              slideTextColor={colors['lightTheme'].grey}
              sliderTextColor={colors['lightTheme'].textTertiary}
              slideBackgroundColor={colors['lightTheme'].secondary}
              sliderBackgroundColor={colors['lightTheme'].crayolaBlue}
              selectedTab={selectedTab}
              containerStyle={[globalStyles.mV12]}
            />
          </View>

          {response.isFetching ? (
            <ActivityIndicator />
          ) : (
            <ScrollCarousel
              ref={sliderRef}
              onScroll={(index) => {
                const selectedWidth = measurements.selectedWidth * index;
                x.value = withSpring(selectedWidth);
                onChangeTab(index);
              }}
            >
              <View style={{ width: ACTUAL_WIDTH }}>
                <ManualOrderView
                  cartData={cartData}
                  onDeletePress={onDeletePress}
                />
              </View>
              <View style={{ width: ACTUAL_WIDTH }}>
                <UploadOrderView
                  cartData={cartData}
                  onPressNavigation={onNavigationToPoDetails}
                  selectedPos={selectedPos}
                  setSelectedPos={setSelectedPos}
                />
              </View>
              <View style={{ width: ACTUAL_WIDTH }}>
                <EmailOrderView
                  cartData={cartData}
                  onPressNavigation={onNavigationToPoDetails}
                  selectedPos={selectedPos}
                  setSelectedPos={setSelectedPos}
                />
              </View>
            </ScrollCarousel>
          )}
        </View>
      ) : (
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
      )}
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
    </SafeAreaView>
  );
};
