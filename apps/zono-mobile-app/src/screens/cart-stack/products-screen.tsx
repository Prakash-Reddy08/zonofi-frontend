import React, { useCallback } from 'react';
import { QuickLinksStackNavProps } from '../../navigation';
import { View, Animated as RNAnimated } from 'react-native';
import {
  ProductsView,
  Route,
  SceneMap,
  SchemesView,
  SortDirection,
  Strings,
  Toast,
  TabView,
  ZONOAPPROUTES,
  colors,
  globalStyles,
  AppliedFilters,
  ComingSoonPlaceholder,
  AppName,
  CategoriesComponent,
  SchemeChipsComponent,
} from '@zonofi/zono-app';
import {
  updateSortField,
  dispatch,
  useAppSelector,
  getSelectedPrincipalAccount,
  hideToast,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  ProductsScreenFilterModal,
  ProductsScreenSearchFilterModal,
} from '@zonofi/zono-app';
import { useFocusEffect } from '@react-navigation/native';
import UltimateConfig from 'react-native-ultimate-config';

export const ProductsScreen: React.FC<
  QuickLinksStackNavProps<'ProductsScreen'>
> = ({ navigation, route }) => {
  const productsScreenFilterBottomSheetModalRef =
    React.useRef<BottomSheetModal>(null);

  const productsScreenSearchFilterBottomSheetModalRef =
    React.useRef<BottomSheetModal>(null);
  const forceRender = new RNAnimated.Value(0);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const FirstRoute = (props) => {
    return (
      <ProductsView
        navigation={navigation}
        route={route}
        headerTransparentOnScroll={forceRender}
      />
    );
  };
  const SecondRoute = (props) => (
    <SchemesView
      route={route}
      navigation={navigation}
      headerTransparentOnScroll={forceRender}
    />
  );

  const ThirdRoute = () => (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.flexColAlCenterJcCenter,
        { backgroundColor: colors['lightTheme'].secondary },
      ]}
    >
      <ComingSoonPlaceholder featureName={Strings.RECOMMENDED_ORDERS} />
    </View>
  );

  const handlePresentModalPress = React.useCallback(() => {
    productsScreenFilterBottomSheetModalRef.current?.present();
  }, []);

  const handlePresentSearchModalPress = React.useCallback(() => {
    productsScreenSearchFilterBottomSheetModalRef?.current?.present();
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

  const renderScene =
    UltimateConfig.APP === AppName.PHARMCONNECT
      ? SceneMap({
          first: FirstRoute,
          second: SecondRoute,
          third: ThirdRoute,
        })
      : SceneMap({
          first: FirstRoute,
          second: SecondRoute,
        });

  const sceneList: Route[] =
    UltimateConfig.APP === AppName.PHARMCONNECT
      ? [
          { key: 'first', title: Strings.PRODUCTS },
          { key: 'second', title: Strings.SCHEMES },
          { key: 'third', title: Strings.RECOMMEND },
        ]
      : [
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
          showCart: true,
          subHeaderText: selectedPrincipal.spaceName,
        }}
        initialPagePosition={route?.params?.id || 0}
        tabBarConfig={{
          height: 32,
          safeMargins: 70,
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
      />
      <Toast
        position={{ top: 120 }}
        onCrossPress={() => dispatch(hideToast())}
      />
    </React.Fragment>
  );
};
