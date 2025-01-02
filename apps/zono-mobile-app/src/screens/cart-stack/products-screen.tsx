import React, { useCallback } from 'react';
import {
  ProductSearchWithImageModal,
  QuickLinksStackNavProps,
} from '@zonofi/zono-app';
import { Animated as RNAnimated } from 'react-native';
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
  CategoriesComponent,
  SchemeChipsComponent,
  ACTUAL_HEIGHT,
} from '@zonofi/zono-app';
import {
  updateSortField,
  dispatch,
  useAppSelector,
  getSelectedPrincipalAccount,
  getIsDistributorFlow,
} from '@zonofi/seller-rtk-store';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  ProductsScreenFilterModal,
  ProductsScreenSearchFilterModal,
} from '@zonofi/zono-app';
import { useFocusEffect } from '@react-navigation/native';

export const ProductsScreen: React.FC<
  QuickLinksStackNavProps<'ProductsScreen'>
> = ({ navigation, route }) => {
  const productsScreenFilterBottomSheetModalRef =
    React.useRef<BottomSheetModal>(null);

  const productsScreenSearchFilterBottomSheetModalRef =
    React.useRef<BottomSheetModal>(null);
  const productSearchWithImageModalRef = React.useRef<BottomSheetModal>(null);
  const forceRender = new RNAnimated.Value(0);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const isDistributorFlow = useAppSelector(getIsDistributorFlow);

  const FirstRoute = () => {
    return (
      <ProductsView
        navigation={navigation}
        route={route}
        headerTransparentOnScroll={forceRender}
        shimmerHeight={ACTUAL_HEIGHT * 0.15}
      />
    );
  };
  const SecondRoute = () => (
    <SchemesView
      route={route}
      navigation={navigation}
      headerTransparentOnScroll={forceRender}
    />
  );

  const handlePresentModalPress = React.useCallback(() => {
    productsScreenFilterBottomSheetModalRef.current?.present();
  }, []);

  const handlePresentSearchModalPress = React.useCallback(() => {
    productsScreenSearchFilterBottomSheetModalRef?.current?.present();
  }, []);

  const handlePresentSearchWithImagePress = React.useCallback(() => {
    productSearchWithImageModalRef?.current?.present();
  }, []);

  const CategoryComponent = () => {
    return <CategoriesComponent />;
  };

  const SchemeChipFilter = () => {
    return <SchemeChipsComponent />;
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

  return (
    <React.Fragment>
      <TabView
        currScreenName={ZONOAPPROUTES.PRODUCTS_SCREEN}
        SceneList={sceneList}
        renderScene={renderScene}
        headerTransparentOnScroll={forceRender}
        headerProps={{
          headerText: Strings.CATALOGUE,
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
      <ProductsScreenFilterModal
        ref={productsScreenFilterBottomSheetModalRef}
      />
      <ProductsScreenSearchFilterModal
        ref={productsScreenSearchFilterBottomSheetModalRef}
        navigation={navigation}
        route={route}
        onImageSearch={handlePresentSearchWithImagePress}
      />
      <ProductSearchWithImageModal
        ref={productSearchWithImageModalRef}
        onCloseHandler={handlePresentSearchModalPress}
      />
    </React.Fragment>
  );
};
