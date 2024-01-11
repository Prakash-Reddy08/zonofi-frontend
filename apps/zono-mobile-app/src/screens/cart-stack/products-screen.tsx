import React, { useCallback } from 'react';
import { QuickLinksStackNavProps } from '../../navigation';
import { Text, TouchableOpacity, View } from 'react-native';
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
  checkComingSoon,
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

export const ProductsScreen: React.FC<
  QuickLinksStackNavProps<'ProductsScreen'>
> = ({ navigation }) => {
  const COMING_SOON = checkComingSoon();

  const productsScreenFilterBottomSheetModalRef =
    React.useRef<BottomSheetModal>(null);

  const productsScreenSearchFilterBottomSheetModalRef =
    React.useRef<BottomSheetModal>(null);

  const FirstRoute = () => <ProductsView navigation={navigation} />;

  const SecondRoute = () => <SchemesView navigation={navigation} />;

  const ThirdRoute = () =>
    COMING_SOON ? (
      <View
        style={[
          globalStyles.flex1,
          globalStyles.flexColAlCenterJcCenter,
          { backgroundColor: colors['lightTheme'].secondary },
        ]}
      >
        <ComingSoonPlaceholder featureName={Strings.RECOMMENDED_ORDERS} />
      </View>
    ) : (
      <SuggestedProductsView
        navigateToOrder={() =>
          // @ts-ignore
          navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
            screen: ZONOAPPROUTES.CART_SCREEN,
          })
        }
      />
    );

  const handlePresentModalPress = React.useCallback(() => {
    productsScreenFilterBottomSheetModalRef.current?.present();
  }, []);

  const BelowTabBarComponent = () => {
    const tabBarConfig = useAppSelector(getTabsCurrentIndex);

    return (
      tabBarConfig[ZONOAPPROUTES.PRODUCTS_SCREEN] !== 2 && (
        <View>
          <View
            style={[
              globalStyles.flexRowAlCenter,
              globalStyles.pV12,
              { borderBottomRightRadius: 12, borderBottomLeftRadius: 12 },
            ]}
          >
            <TouchableOpacity
              style={[
                globalStyles.flex1,
                globalStyles.flexRowAlCenter,
                globalStyles.pV12,
                globalStyles.mL12,
                globalStyles.borderRd8,
                { backgroundColor: colors['lightTheme'].secondary },
              ]}
              onPress={() => {
                productsScreenSearchFilterBottomSheetModalRef?.current?.present();
              }}
            >
              <Icon
                type="evilicon"
                name="search"
                size={25}
                style={[globalStyles.mH12]}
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
                color={colors['lightTheme'].secondary}
                style={[globalStyles.mH12]}
              />
            </TouchableOpacity>
          </View>
        </View>
      )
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
    third: ThirdRoute,
  });

  const sceneList: Route[] = [
    { key: 'first', title: Strings.PRODUCTS },
    { key: 'second', title: Strings.SCHEMES },
    {
      key: 'third',
      title: Strings.RECOMMEND,
    },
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
        tabBarConfig={{
          height: 32,
          safeMargins: 70,
          tabsTextColor: colors['lightTheme'].crayolaBlue,
          tabSliderTextColor: colors['lightTheme'].crayolaBlue,
          tabViewBackgroundColor: colors['lightTheme'].brightGrayOpacity70,
          tabSliderBackgroundColor: colors['lightTheme'].secondary,
          tabContainerStyle: [globalStyles.mV12],
          tabViewTextColor: colors['lightTheme'].textTertiary,
          belowTabBarComponent: BelowTabBarComponent,
          appliedFilterComponent: appliedFilterComponent,
          showBack: true,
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
