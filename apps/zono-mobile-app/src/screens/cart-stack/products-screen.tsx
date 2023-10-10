import React, { useState } from 'react';
import { CartStackNavProps } from '../../navigation';
import { Text, TouchableOpacity, View } from 'react-native';
import {
  ProductsView,
  Route,
  SceneMap,
  SchemesView,
  SortDirection,
  SortField,
  Strings,
  SuggestedProductsView,
  Toast,
  TabView,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { useAppSelector, getTabsCurrentIndex } from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import Icon from 'react-native-easy-icon';
import {
  ProductsScreenFilterModal,
  ProductsScreenSearchFilterModal,
} from '@zonofi/zono-app';

export const ProductsScreen: React.FC<CartStackNavProps<'ProductsScreen'>> = ({
  navigation,
}) => {
  const productsScreenFilterBottomSheetModalRef =
    React.useRef<BottomSheetModal>(null);

  const productsScreenSearchFilterBottomSheetModalRef =
    React.useRef<BottomSheetModal>(null);

  const [sortField, setSortField] = useState<{
    field: string;
    direction: SortDirection;
  }>({
    field: '',
    direction: SortDirection.ASCENDING,
  });

  const FirstRoute = () => (
    <ProductsView navigation={navigation} sortField={sortField} />
  );

  const SecondRoute = () => (
    <SchemesView navigation={navigation} sortField={sortField} />
  );
  const ThirdRoute = () => (
    <SuggestedProductsView
      navigateToOrder={() =>
        // @ts-ignore
        navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
          screen: ZONOAPPROUTES.CART_SCREEN,
        })
      }
    />
  );

  const toggleSort = (sortField: SortField) => {
    setSortField(sortField);
  };
  const handlePresentModalPress = React.useCallback(() => {
    productsScreenFilterBottomSheetModalRef.current?.present();
  }, []);

  const belowTabBarComponent = () => {
    const currentIndex = useAppSelector(getTabsCurrentIndex);
    return (
      <View style={[globalStyles.flexRowAlCenter, globalStyles.pV12]}>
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
            {currentIndex === 1 ? Strings.SCHEMES : Strings.PRODUCTS}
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
  return (
    <React.Fragment>
      <TabView
        SceneList={sceneList}
        renderScene={renderScene}
        tabBarConfig={{
          height: 32,
          safeMargins: 90,
          tabsTextColor: colors['lightTheme'].grey,
          tabSliderTextColor: colors['lightTheme'].textTertiary,
          tabViewBackgroundColor: colors['lightTheme'].secondary,
          tabSliderBackgroundColor: colors['lightTheme'].crayolaBlue,
          tabContainerStyle: [globalStyles.mV12],
          tabViewTextColor: colors['lightTheme'].grey,
          belowTabBarComponent: belowTabBarComponent,
          showBack: true,
        }}
      />
      <ProductsScreenFilterModal
        ref={productsScreenFilterBottomSheetModalRef}
        toggleSort={toggleSort}
      />
      <ProductsScreenSearchFilterModal
        ref={productsScreenSearchFilterBottomSheetModalRef}
        navigation={navigation}
        sortField={sortField}
      />
      <Toast />
    </React.Fragment>
  );
};
