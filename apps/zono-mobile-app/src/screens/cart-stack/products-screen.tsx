import React, { useCallback, useRef } from 'react';
import {
  ChipFilter,
  ProductsModalGroup,
  ProductsModalRef,
  QuickLinksStackNavProps,
  useGetCartData,
  ViewCart,
} from '@zonofi/zono-app';
import {
  ProductsView,
  Route,
  SceneMap,
  SchemesView,
  SortDirection,
  Strings,
  TabView,
  ZONOAPPROUTES,
  colors,
  AppliedFilters,
  ACTUAL_HEIGHT,
} from '@zonofi/zono-app';
import {
  updateSortField,
  dispatch,
  useAppSelector,
  getSelectedPrincipalAccount,
  getIsDistributorFlow,
  MobileSiftScreen,
  TreeFilterKeys,
  ListFilterKeys,
} from '@zonofi/seller-rtk-store';
import { useFocusEffect } from '@react-navigation/native';
import { View } from 'react-native';

export const ProductsScreen: React.FC<
  QuickLinksStackNavProps<'ProductsScreen'>
> = ({ navigation, route }) => {
  const ref = useRef<ProductsModalRef>(null);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const isDistributorFlow = useAppSelector(getIsDistributorFlow);

  const FirstRoute = () => {
    return <ProductsView shimmerHeight={ACTUAL_HEIGHT * 0.15} />;
  };
  const SecondRoute = () => <SchemesView />;

  const handlePresentModalPress = React.useCallback(() => {
    ref.current?.showFilterModal();
  }, []);

  const handlePresentSearchModalPress = React.useCallback(() => {
    ref.current?.showSearchModal();
  }, []);

  const handlePresentSearchWithImagePress = React.useCallback(() => {
    ref.current?.showImageSearchModal();
  }, []);

  const CategoryComponent = () => {
    return (
      <ChipFilter
        screen={MobileSiftScreen.PRODUCTS}
        filterKey={TreeFilterKeys.Categories}
      />
    );
  };

  const SchemeChipFilter = () => {
    return (
      <ChipFilter
        screen={MobileSiftScreen.SCHEMES}
        filterKey={ListFilterKeys.SchemeStatus}
      />
    );
  };

  const appliedFilterComponent = () => {
    return (
      <AppliedFilters
        openFilters={() => {
          handlePresentModalPress();
        }}
      />
    );
  };

  const renderScene = SceneMap({
    first: FirstRoute,
    second: SecondRoute,
  });

  const sceneList: Route[] = [
    { key: 'first', title: Strings.PRODUCTS },
    { key: 'second', title: Strings.SCHEMES },
  ];

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(
          updateSortField({
            field: '',
            direction: SortDirection.ASCENDING,
          })
        );
      };
    }, [])
  );

  const { totalOrderValue, schemeSavings, totalSkuCounts } = useGetCartData();

  const navigateToCart = () => {
    // @ts-ignore
    navigation.navigate(ZONOAPPROUTES.CART_STACK, {
      screen: ZONOAPPROUTES.CART_SCREEN,
    });
  };

  return (
    <React.Fragment>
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
          onImageSearchClick: handlePresentSearchWithImagePress,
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
          appliedFilterComponent: appliedFilterComponent,
          handlePresentModalPress: handlePresentModalPress,
          categoryComponent: CategoryComponent,
          SchemeFilterComponent: SchemeChipFilter,
          handlePresentSearchModalPress: handlePresentSearchModalPress,
          showBack: true,
          showHeader: true,
        }}
      />
      {totalSkuCounts > 0 && (
        <>
          <ViewCart
            totalSkuCounts={totalSkuCounts}
            totalOrderValue={totalOrderValue}
            schemeSavings={schemeSavings}
            onPress={navigateToCart}
            disabled={totalSkuCounts === 0}
            buttonText={Strings.VIEW_CART}
            gradientStyles={[{ bottom: 2 }]}
          />
          <View style={{ height: 70 }} />
        </>
      )}
      <ProductsModalGroup ref={ref} />
    </React.Fragment>
  );
};
