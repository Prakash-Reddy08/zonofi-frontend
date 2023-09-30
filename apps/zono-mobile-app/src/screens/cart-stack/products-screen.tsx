import React, { useEffect, useState } from 'react';
import { CartStackNavProps } from '../../navigation';
import { ActivityIndicator, Text, View } from 'react-native';
import {
  ACTUAL_WIDTH,
  AnimatedSearchBar,
  ProductsScreenHeader,
  ProductsView,
  RNSmartFilter,
  SchemesView,
  ScrollCarousel,
  SortDirection,
  SortField,
  Strings,
  SuggestedProductsView,
  ZONOAPPROUTES,
  colors,
  discountSchemesFilter,
  freeQtySchemesFilter,
  getSliderSelectedWidth,
  globalStyles,
  ptsProductsFilter,
  ptsSchemesFilter,
} from '@zonofi/zono-app';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSharedValue, withSpring } from 'react-native-reanimated';
import {
  dispatch,
  updateSearchKey,
  ListInputItemOptions,
  StringInputItemOptions,
  clearAppliedFilter,
  RecentSearchTypes,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

const SAFE_MARGINS = 120;
const WIDTH = ACTUAL_WIDTH - SAFE_MARGINS;

export const ProductsScreen: React.FC<CartStackNavProps<'ProductsScreen'>> = ({
  navigation,
}) => {
  const x = useSharedValue(0);
  const [swap, setSwap] = React.useState(true);
  const [selectedTab, setSelectedTab] = React.useState(0);

  // ref
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);

  const [sortField, setSortField] = useState<{
    field: string;
    direction: SortDirection;
  }>({
    field: '',
    direction: SortDirection.ASCENDING,
  });

  const sliderRef = React.useRef(null);

  const measurements = getSliderSelectedWidth(SAFE_MARGINS, 3);

  const onNextClick = (index: number) => {
    sliderRef?.current?.scrollTo({
      x: ACTUAL_WIDTH * index,
      y: 0,
      animated: true,
    });

    console.log(index, 'INDEXXX');

    setSelectedTab(index);
  };

  const goBack = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  const setSwapFalse = () => {
    setSwap(false);
  };

  const setSwapTrue = () => {
    setSwap(true);
  };

  const toggleSort = (sortField: SortField) => {
    setSortField(sortField);
  };

  // callbacks
  const handlePresentModalPress = React.useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);

  useEffect(() => {
    dispatch(updateSearchKey(''));
    dispatch(clearAppliedFilter());
    setSortField({
      field: '',
      direction: SortDirection.ASCENDING,
    });
  }, [selectedTab, swap]);

  const onChangeTab = (index: number) => {
    setSelectedTab(index);
  };

  useEffect(() => {
    sliderRef?.current?.scrollTo({
      x: ACTUAL_WIDTH * selectedTab,
      y: 0,
      animated: true,
    });
  }, [swap]);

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
          globalStyles.pT10,
        ]}
      >
        {!swap && (
          <AnimatedSearchBar
            onPress={() => {
              dispatch(updateSearchKey(''));
              setSwap(true);
            }}
            recentSearchType={
              selectedTab === 0
                ? RecentSearchTypes.PRODUCTS
                : RecentSearchTypes.SCHEMES
            }
            placeholder={Strings.SEARCH_BY_SKU_OR_PRODUCT}
          />
        )}
        {swap && (
          <ProductsScreenHeader
            goBack={goBack}
            onNextClick={onNextClick}
            onPressSearchBar={setSwapFalse}
            x={x}
            onPressFilter={handlePresentModalPress}
            selectedTab={selectedTab}
          />
        )}
      </View>
      {swap ? (
        <ScrollCarousel
          ref={sliderRef}
          onScroll={(index) => {
            console.log('popppppppxxxx');
            const selectedWidth = measurements.selectedWidth * index;
            // x.value = withSpring(selectedWidth);
            onChangeTab(index);
          }}
        >
          <View style={{ width: ACTUAL_WIDTH }}>
            <ProductsView navigation={navigation} sortField={sortField} />
          </View>

          <View style={{ width: ACTUAL_WIDTH }}>
            <SchemesView navigation={navigation} sortField={sortField} />
          </View>
          <View style={{ width: ACTUAL_WIDTH }}>
            <SuggestedProductsView
              navigateToOrder={() =>
                // @ts-ignore
                navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
                  screen: ZONOAPPROUTES.CART_SCREEN,
                })
              }
            />
          </View>
        </ScrollCarousel>
      ) : selectedTab === 0 ? (
        <ProductsView
          navigation={navigation}
          sortField={sortField}
          searchView={true}
        />
      ) : (
        <SchemesView
          navigation={navigation}
          sortField={sortField}
          searchView={true}
        />
      )}
      <RNSmartFilter
        ref={bottomSheetModalRef}
        stringInputItemOptions={[StringInputItemOptions.skuCode]}
        listInputItemOptions={
          selectedTab === 0
            ? [
                ListInputItemOptions.status,
                ListInputItemOptions.divisions,
                ListInputItemOptions.collections,
                ListInputItemOptions.cfaInventory,
                ListInputItemOptions.stockLevel,
                ListInputItemOptions.cfa,
                ListInputItemOptions.schemeType,
              ]
            : [
                ListInputItemOptions.divisions,
                ListInputItemOptions.cfaInventory,
                ListInputItemOptions.schemeType,
              ]
        }
        sortFilters={
          selectedTab === 0
            ? [ptsProductsFilter]
            : [ptsSchemesFilter, discountSchemesFilter, freeQtySchemesFilter]
        }
        toggleSort={toggleSort}
      />
    </SafeAreaView>
  );
};
