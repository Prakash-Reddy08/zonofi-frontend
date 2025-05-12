import React, { useCallback, useEffect, useRef, useState } from 'react';
import { FlatList, View } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import {
  MobileSiftScreen,
  ProductVariants,
  TreeFilterKeys,
  clearStockWithQuantity,
  dispatch,
  getShowStockToolTip,
  getStockListWithQuantity,
  updateStockWithQuantity,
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
  GradientButton,
  ProductCardType,
  ProductStockGroupModalRef,
  ProductStockGroupModal,
  mapStockProductToProductVariant,
  ScreenWrapper,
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
  const productStockGroupModalRef =
    React.useRef<ProductStockGroupModalRef>(null);
  const [isEditQnty, setIsEditQnty] = React.useState<boolean>(true);
  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();
  const showStockToolTip = useAppSelector(getShowStockToolTip);
  const stockWithQuantity = useAppSelector(getStockListWithQuantity);

  const handleGoBack = () => {
    if (isEditQnty) navigation.canGoBack() && navigation.goBack();
    else setIsEditQnty(true);
  };

  const [productsList, setProductsList] = useState<ProductVariants[]>([]);
  const [lastPageNo, setLastPageNo] = useState<number | null>(null);

  useEffect(() => {
    resetPageNo();
    return () => {
      dispatch(clearStockWithQuantity());
    };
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
    if (isEditQnty && !isEmpty(productsResponse?.data?.products)) {
      nextPage();
    }
  };

  useEffect(() => {
    paginate(productsResponse, productsResponse?.data?.products, () => {});
  }, [productsResponse]);

  const onChangeText = useCallback(
    (product: ProductVariants, quantity: string) => {
      dispatch(
        updateStockWithQuantity({
          productVariantId: Number(product.productVariantId),
          quantity,
          name:
            product?.name ||
            product?.shortName ||
            product?.shortDescription ||
            '',
          assets: product.assets,
          promotions: product.promotions || [],
          categories: product.categories || [],
        })
      );
    },
    []
  );

  const handleSubmit = () => {
    if (isEditQnty) setIsEditQnty(false);
    else {
      productStockGroupModalRef.current?.onOpenCofirm();
    }
  };

  const filteredProduct = React.useMemo(
    () => stockWithQuantity.map(mapStockProductToProductVariant),
    [stockWithQuantity]
  );

  return (
    <ScreenWrapper
      containerStyle={[{ backgroundColor: colors['lightTheme'].cloudedPearl }]}
    >
      <TopHeader
        headerText={Strings.TRIP_STOCK_ISSUE}
        onCrossPress={isEditQnty && handleGoBack}
        onGoBack={!isEditQnty && handleGoBack}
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
          // <KeyboardAwareScrollView
          //   ref={scrollViewRef}
          //   keyboardShouldPersistTaps={'handled'}
          //   enableOnAndroid={true}
          //   showsVerticalScrollIndicator={false}
          //   enableAutomaticScroll={true}
          // >
          <FlatList
            ref={flatlistRef}
            data={isEditQnty ? productsList : filteredProduct}
            keyExtractor={(item) => item?.id?.toString()}
            renderItem={({ item, index }) => (
              <ProductsInfoCard
                type={ProductCardType.STOCK}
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
                needEditCount={isEditQnty}
                onChangeText={onChangeText}
                quantityValue={
                  stockWithQuantity
                    ?.find(
                      (stock) =>
                        stock.variantProductId === item.productVariantId
                    )
                    ?.quantity?.toString() || ''
                }
              />
            )}
            showsVerticalScrollIndicator={false}
            ListFooterComponent={
              config.paginatedLoading ? (
                <ActivityIndicator
                  size={'small'}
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

          // </KeyboardAwareScrollView>
        )}
        {showStockToolTip && productsList.length > 0 && <StockToolTip />}
        <GradientButton
          gradientColor={Array(2).fill(colors.lightTheme.black)}
          text={
            isEditQnty ? Strings.CONTINUE_TO_PREVIEW : Strings.CONFIRM_STOCK
          }
          onPress={handleSubmit}
          disabled={!stockWithQuantity?.length}
          containerStyle={[
            globalStyles.alignItemsCenter,
            globalStyles.mB16,
            globalStyles.p16,
            globalStyles.borderRd12,
          ]}
        />
      </View>
      <ProductStockGroupModal ref={productStockGroupModalRef} />
    </ScreenWrapper>
  );
};
