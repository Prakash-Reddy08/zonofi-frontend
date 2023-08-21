/* eslint-disable prefer-const */
import React from 'react';
import { CartStackNavProps } from '../../navigation';
import { View } from 'react-native';
import {
  ACTUAL_WIDTH,
  AnimatedSearchBar,
  ProductsInfoCard,
  ProductsScreenHeader,
  SchemesInfoCard,
  ScrollCarousel,
  SearchView,
  Strings,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSharedValue, withSpring } from 'react-native-reanimated';
import { FlatList } from 'react-native';
import {
  useGetProductsList,
  useGetProductsListMutation,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { ActivityIndicator } from 'react-native-paper';

const SAFE_MARGINS = 120;
const WIDTH = ACTUAL_WIDTH - SAFE_MARGINS;
const RECENT_SEARCHES = [
  'Johnson baby shampoo 100ml',
  'Syringes',
  'Sun Screen Lotion SPF 50',
  'Ensure Diabetes Care Flavour Vanilla',
];

export const ProductsScreen: React.FC<CartStackNavProps<'ProductsScreen'>> = ({
  navigation,
}) => {
  const x = useSharedValue(0);
  const [swap, setSwap] = React.useState(true);
  const [selectedTab, setSelectedTab] = React.useState(0);
  const [fetchProducts, productsResponse] = useGetProductsListMutation();

  const { productsData } = useGetProductsList({
    fetchProducts,
    productsResponse,
  });

  const sliderRef = React.useRef(null);
  const onNextClick = (index: number) => {
    sliderRef?.current?.scrollTo({
      x: ACTUAL_WIDTH * index,
      y: 0,
      animated: true,
    });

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
              setSwap(true);
            }}
            placeholder={Strings.SEARCH_BY_SKU_OR_PRODUCT}
          />
        )}
        {swap && (
          <ProductsScreenHeader
            goBack={goBack}
            onNextClick={onNextClick}
            onPressSearchBar={setSwapFalse}
            x={x}
          />
        )}
      </View>
      {swap ? (
        <ScrollCarousel
          ref={sliderRef}
          onScroll={(index) => {
            if (index === 0) {
              x.value = withSpring(0);
              setSelectedTab(index);
            }

            if (index === 1) {
              x.value = withSpring(WIDTH / 2);
              setSelectedTab(index);
            }
          }}
        >
          <View style={{ width: ACTUAL_WIDTH }}>
            {productsResponse?.isLoading ? (
              <ActivityIndicator
                color={colors?.lightTheme?.grey75Opacity}
                size={'large'}
                style={[
                  globalStyles.height32,
                  globalStyles.flexColumnAlCenter,
                  globalStyles.mT24,
                ]}
              />
            ) : (
              <FlatList
                data={productsData}
                style={[globalStyles.mH12]}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => (
                  <ProductsInfoCard
                    onPress={() => {
                      navigation.navigate(ZONOAPPROUTES.PRODUCT_DETAILS_SCREEN);
                    }}
                    item={item}
                  />
                )}
              />
            )}
          </View>

          <View style={{ width: ACTUAL_WIDTH }}>
            <FlatList
              data={[1, 2, 3]}
              style={[globalStyles.mH12]}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => <SchemesInfoCard item={item} />}
            />
          </View>
        </ScrollCarousel>
      ) : (
        <SearchView recentSearches={RECENT_SEARCHES} />
      )}
    </SafeAreaView>
  );
};
