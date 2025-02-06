import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, FlatList, View } from 'react-native';
import {
  MobileSiftScreen,
  ProductVariants,
  TreeFilterKeys,
  getShowStockToolTip,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  ChipFilter,
  EmptyStateView,
  ProductsInfoCard,
  SVGS,
  SalesStackNavProps,
  Strings,
  TopHeader,
  colors,
  globalStyles,
  useGetProductsList,
  usePagination,
  StockToolTip,
} from '@zonofi/zono-app';
import { isEmpty } from 'lodash';

import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

export const ProductStockScreen: React.FC<
  SalesStackNavProps<'ProductStockScreen'>
> = ({ navigation, route }) => {
  const ShimmerView = createShimmerPlaceholder(LinearGradient);
  const flatlistRef = useRef<FlatList>(null);
  const scrollViewRef = useRef<KeyboardAwareScrollView>(null);

  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();
  const showStockToolTip = useAppSelector(getShowStockToolTip);
  const handleGoBack = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  const [productsList, setProductsList] = useState<ProductVariants[]>([]);
  const [lastPageNo, setLastPageNo] = useState<number | null>(null);

  useEffect(() => {
    resetPageNo();
  }, []);

  const { productsResponse } = useGetProductsList({
    pageNo: pageNo,
    resetPageNo: resetPageNo,
  });

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      productsResponse.isSuccess &&
      productsResponse.data?.products
    ) {
      const currentPageNo = productsResponse?.originalArgs?.params?.pageNo;
      setProductsList((prevData) => {
        const newProducts =
          productsResponse.data?.products?.map((product) => ({
            ...product,
            stockQuantity: '',
          })) ?? [];

        if (currentPageNo === 1) {
          return newProducts;
        } else {
          if (currentPageNo !== lastPageNo) {
            return [...prevData, ...newProducts];
          } else {
            return prevData;
          }
        }
      });
      setLastPageNo(Number(currentPageNo));
    }
  }, [productsResponse, config]);

  const handleEndReached = () => {
    if (!isEmpty(productsResponse?.data?.products)) {
      nextPage();
    }
  };

  useEffect(() => {
    paginate(productsResponse, productsResponse?.data?.products, () => {});
  }, [productsResponse]);

  const onChangeText = useCallback(
    (product: ProductVariants, quantity: string) => {
      const updatedList = productsList.map((item) =>
        item.productVariantId === product.productVariantId
          ? { ...item, stockQuantity: quantity }
          : item
      );
      setProductsList(updatedList);
    },
    [productsList]
  );

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={'Trip Stock Issue'}
        onCrossPress={handleGoBack}
        subHeaderText={''}
        subHeaderTextWidth={ACTUAL_WIDTH * 0.8}
      />
      <ChipFilter
        screen={MobileSiftScreen.PRODUCTS}
        filterKey={TreeFilterKeys.Categories}
      />
      <View style={[globalStyles.pH16, globalStyles.pT10, globalStyles.flex1]}>
        {pageNo === 1 && config.loading ? (
          Array(12)
            .fill(0)
            .map((_, index) => (
              <ShimmerView
                key={index}
                height={ACTUAL_HEIGHT * 0.08}
                width={ACTUAL_WIDTH * 0.92}
                visible={false}
                shimmerStyle={[globalStyles.borderRd8, globalStyles.mT10]}
              />
            ))
        ) : (
          <KeyboardAwareScrollView
            ref={scrollViewRef}
            keyboardShouldPersistTaps={'handled'}
            enableOnAndroid={true}
            showsVerticalScrollIndicator={false}
            enableAutomaticScroll={true}
          >
            <FlatList
              ref={flatlistRef}
              data={productsList}
              keyExtractor={(item) => item?.id?.toString()}
              renderItem={({ item, index }) => (
                <ProductsInfoCard
                  item={item}
                  index={index}
                  key={index}
                  requiredSecondSection={<></>}
                  isDisabled
                  mainCardStyle={{
                    paddingVertical: 6,
                  }}
                  productImageStyle={{
                    width: 40,
                    height: 42,
                  }}
                  needEditCount
                  onChangeText={onChangeText}
                  quantityValue={item?.stockQuantity}
                />
              )}
              showsVerticalScrollIndicator={false}
              ListFooterComponent={
                config.paginatedLoading ? (
                  <ActivityIndicator
                    size={'large'}
                    color={colors['lightTheme'].secondaryBlack}
                  />
                ) : null
              }
              contentContainerStyle={[globalStyles.pB100]}
              ListEmptyComponent={() => (
                <EmptyStateView
                  icon={<SVGS.NoProduct />}
                  headerText={Strings.NO_PRODUCT}
                />
              )}
              onEndReachedThreshold={0.3}
              onEndReached={handleEndReached}
              keyboardShouldPersistTaps="handled"
            />
            {showStockToolTip && productsList.length > 0 && <StockToolTip />}
          </KeyboardAwareScrollView>
        )}
      </View>
    </View>
  );
};
