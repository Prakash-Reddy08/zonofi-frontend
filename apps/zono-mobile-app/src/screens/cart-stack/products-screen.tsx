import React, { useCallback } from 'react';
import { QuickLinksStackNavProps } from '../../navigation';
import {
  Text,
  TouchableOpacity,
  View,
  Animated as RNAnimated,
} from 'react-native';
import {
  ProductsView,
  Route,
  SceneMap,
  SchemesView,
  SortDirection,
  Strings,
  SuggestedProductsView,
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
  useAppSelector,
  getTabsCurrentIndex,
  updateSortField,
  dispatch,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import Icon from 'react-native-easy-icon';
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

  const isZonoDigital = UltimateConfig.APP === AppName.ZONO_DIGITAL;

  const FirstRoute = (props) => {
    return (
      <ProductsView
        navigation={navigation}
        headerTransparentOnScroll={forceRender}
        absoluteHeaderHeight={props?.absoluteHeaderHeight}
      />
    );
  };
  const SecondRoute = (props) => (
    <SchemesView
      navigation={navigation}
      absoluteHeaderHeight={props?.absoluteHeaderHeight}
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

  const BelowTabBarComponent = () => {
    const tabBarConfig = useAppSelector(getTabsCurrentIndex);

    return (
      tabBarConfig[ZONOAPPROUTES.PRODUCTS_SCREEN] !== 2 && (
        <View
          style={[
            globalStyles.flexRowAlCenter,
            globalStyles.pV12,
            globalStyles.mH12,
            globalStyles.mB12,
            globalStyles.shadowGrey90Effect,
            globalStyles.borderRd8,
            { backgroundColor: colors['lightTheme'].secondary },
          ]}
        >
          <TouchableOpacity
            style={[
              globalStyles.flex1,
              globalStyles.flexRowAlCenter,
              globalStyles.flexAlignBase,
            ]}
            onPress={() => {
              productsScreenSearchFilterBottomSheetModalRef?.current?.present();
            }}
          >
            <Icon
              type="evilicon"
              name="search"
              size={25}
              style={[globalStyles.mH12, globalStyles.pT5]}
            />
            <Text
              style={[
                globalStyles.poppinMedium14,
                { color: colors['lightTheme'].grey },
              ]}
            >
              {tabBarConfig[ZONOAPPROUTES.PRODUCTS_SCREEN] === 1
                ? Strings.SEARCH_SCHEMES
                : Strings.SEARCH_PRODUCTS}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={handlePresentModalPress}>
            <Icon
              name="sliders"
              type="font-awesome"
              size={25}
              color={
                UltimateConfig.APP === AppName.PHARMCONNECT
                  ? colors['lightTheme'].secondary
                  : colors['lightTheme'].grey
              }
              style={[globalStyles.mH12]}
            />
          </TouchableOpacity>
        </View>
      )
    );
  };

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
          {
            key: 'third',
            title: Strings.RECOMMEND,
          },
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
          tabContainerStyle: [globalStyles.mV12],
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
      />
      <Toast position={{ top: 140 }} />
    </React.Fragment>
  );
};
