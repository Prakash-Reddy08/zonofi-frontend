import React from 'react';
import { BottomNavigationStackNavProps } from '../../navigation';
import { ActivityIndicator, View } from 'react-native';
import {
  ACTUAL_WIDTH,
  AnimatedSearchBar,
  CartsScreenHeader,
  CheckoutModal,
  CongratulationsCartModal,
  EmailOrderView,
  ManualOrderView,
  OrderDetailsCheckoutModal,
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
  ProductVariants,
  RecentSearchTypes,
  dispatch,
  getSelectedPrincipalAccount,
  updateSearchKey,
  useAppSelector,
  useGetProductsList,
  useGetProductsListMutation,
  useLazyListCartQuery,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';

const SAFE_MARGINS = 24;
const WIDTH = ACTUAL_WIDTH - SAFE_MARGINS;
enum VIEWS {
  MAIN = 'main',
  SEARCH = 'search',
}
export const CartScreen: React.FC<
  BottomNavigationStackNavProps<'CartScreen'>
> = ({ navigation }) => {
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
  const [selectedTab, setSelectedTab] = React.useState(0);
  const [swap, setSwap] = React.useState(VIEWS.MAIN);
  const [isVisible, setIsVisible] = React.useState(false);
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
  const texts = ['Manual Order', 'Upload Order', 'Email Order'];
  const measurements = getSliderSelectedWidth(SAFE_MARGINS, texts.length);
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
    showOrderDetailsCheckOutModal();
  }, [selectedPrincipal]);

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

  const cartData = response.currentData?.files;

  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        {
          backgroundColor: colors['lightTheme'].tertiary,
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
              texts={texts}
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
                setSelectedTab(index);
              }}
            >
              <View style={{ width: ACTUAL_WIDTH }}>
                <ManualOrderView />
              </View>
              <View style={{ width: ACTUAL_WIDTH }}>
                <UploadOrderView
                  cartData={cartData}
                  onPressNavigation={onNavigationToPoDetails}
                />
              </View>
              <View style={{ width: ACTUAL_WIDTH }}>
                <EmailOrderView />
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
        header="Confirmation!"
        isVisible={isVisible}
        subTexts={[
          {
            highlight: true,
            text: '2 upload orders',
          },
          {
            highlight: false,
            text: 'with 24 product will check out.',
          },
        ]}
        variant="success"
        cancelButtonOnPress={() => {
          setIsVisible(false);
        }}
        primaryButtonOnPress={() => {
          setIsVisible(false);
        }}
      />
      <CongratulationsCartModal
        ordersCount={12}
        ref={congratulationsCartModalRef}
      />
      <OrderDetailsCheckoutModal
        ref={orderDetailsCheckouModalRef}
        onPress={() => {
          setIsVisible(true);
        }}
      />
    </SafeAreaView>
  );
};
