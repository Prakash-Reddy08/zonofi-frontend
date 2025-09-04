import React, { useCallback, useEffect, useRef } from 'react';
import {
  FilterSelectionItemOptions,
  ProductsModalGroup,
  ProductsModalRef,
  QuickLinksStackNavProps,
  ScreenWrapper,
  useGetCartData,
  useGetIsUserPermitted,
  ViewCart,
} from '@zonofi/zono-app';
import {
  ProductsView,
  Route,
  SceneMap,
  SchemesView,
  Strings,
  TabView,
  ZONOAPPROUTES,
  colors,
  ACTUAL_HEIGHT,
} from '@zonofi/zono-app';
import {
  useAppSelector,
  getSelectedPrincipalAccount,
  getIsDistributorFlow,
  MobileSiftScreen,
  getTabsCurrentIndex,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { View } from 'react-native';

export const ProductsScreen: React.FC<
  QuickLinksStackNavProps<'ProductsScreen'>
> = ({ navigation, route }) => {
  const ref = useRef<ProductsModalRef>(null);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const isDistributorFlow = useAppSelector(getIsDistributorFlow);
  const currentTabConfig = useAppSelector(getTabsCurrentIndex);
  const loggedInUser = useGetLoggedInUserType();
  const canCreateProduct =
    useGetIsUserPermitted(['product_write']) && loggedInUser !== 'distributor';
  const currentTabIndex = currentTabConfig[ZONOAPPROUTES.PRODUCTS_SCREEN];

  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    getCart();
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const FirstRoute = React.useCallback(() => {
    return (
      <ProductsView
        shimmerHeight={ACTUAL_HEIGHT * 0.15}
        refreshing={currentTabIndex === 0 && refreshing}
        onRefresh={onRefresh}
      />
    );
  }, [currentTabIndex, onRefresh, refreshing]);
  const SecondRoute = React.useCallback(
    () => (
      <SchemesView
        refreshing={currentTabIndex === 1 && refreshing}
        onRefresh={onRefresh}
      />
    ),
    [currentTabIndex, onRefresh, refreshing],
  );

  const handlePresentModalPress = React.useCallback(() => {
    ref.current?.showFilterModal();
  }, []);

  const handlePresentSearchModalPress = React.useCallback(() => {
    ref.current?.showSearchModal();
  }, []);

  const handlePresentSearchWithImagePress = React.useCallback(() => {
    ref.current?.showImageSearchModal();
  }, []);

  const renderScene = SceneMap({
    first: FirstRoute,
    second: SecondRoute,
  });

  const sceneList: Route[] = [
    { key: 'first', title: Strings.PRODUCTS },
    { key: 'second', title: Strings.SCHEMES },
  ];

  const { getCart, totalOrderValue, schemeSavings, totalSkuCounts } =
    useGetCartData({
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId || '',
      customerId: selectedPrincipal?.inviteId || '',
    });

  useEffect(() => {
    getCart();
  }, []);

  const navigateToCart = () => {
    // @ts-ignore
    navigation.navigate(ZONOAPPROUTES.CART_STACK, {
      screen: ZONOAPPROUTES.CART_SCREEN,
    });
  };

  const handleAppliedFilterPress = useCallback(
    (filter: FilterSelectionItemOptions) => {
      ref.current?.openAppliedFilter(filter);
    },
    [],
  );

  const navigateToAddProduct = () => {
    if (currentTabIndex === 0 && canCreateProduct) {
      // @ts-ignore
      navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
        screen: ZONOAPPROUTES.ADD_PRODUCT_SCREEN,
      });
    }
  };

  return (
    <ScreenWrapper>
      <TabView
        currScreenName={ZONOAPPROUTES.PRODUCTS_SCREEN}
        SceneList={sceneList}
        renderScene={renderScene}
        headerProps={{
          headerText: Strings.PRODUCTS,
          showNavigator: true,
          showFilter: true,
          showSearch: true,
          showCart: isDistributorFlow,
          subHeaderText: selectedPrincipal?.spaceName,
          showAddIcon: currentTabIndex === 0 && canCreateProduct,
          onImageSearchClick: handlePresentSearchWithImagePress,
          filterScreen:
            currentTabIndex === 1
              ? MobileSiftScreen.SCHEMES
              : MobileSiftScreen.PRODUCTS,
          onGoBack: () =>
            //@ts-ignore
            navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
              screen: ZONOAPPROUTES.HOME_SCREEN,
            }),
        }}
        initialPagePosition={route?.params?.id || 0}
        tabBarConfig={{
          height: 32,
          safeMargins: 70,
          tabContainerStyle: { marginTop: 15 },
          tabsTextColor:
            colors['lightTheme'].screenTabHeaderColors.tabsTextColor,
          tabSliderTextColor:
            colors['lightTheme'].screenTabHeaderColors.tabSliderTextColor,
          tabViewBackgroundColor:
            colors['lightTheme'].screenTabHeaderColors.tabViewBackgroundColor,
          tabSliderBackgroundColor:
            colors['lightTheme'].screenTabHeaderColors.tabSliderBackgroundColor,
          tabViewTextColor:
            colors['lightTheme'].screenTabHeaderColors.tabViewTextColor,
          handlePresentModalPress: handlePresentModalPress,
          handlePresentSearchModalPress: handlePresentSearchModalPress,
          handleAppliedFilterPress: handleAppliedFilterPress,
          showHeader: true,
          onPlusIconPress: navigateToAddProduct,
        }}
        showBelowTabHeader={true}
      />
      {selectedPrincipal?.inviteId && totalSkuCounts > 0 && (
        <>
          <ViewCart
            totalSkuCounts={totalSkuCounts}
            totalOrderValue={totalOrderValue}
            schemeSavings={schemeSavings}
            onPress={navigateToCart}
            disabled={totalSkuCounts === 0}
            buttonText={Strings.VIEW_CART}
          />
          <View style={{ height: 70 }} />
        </>
      )}
      <ProductsModalGroup ref={ref} />
    </ScreenWrapper>
  );
};
