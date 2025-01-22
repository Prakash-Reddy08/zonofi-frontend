import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, View } from 'react-native';
import {
  dispatch,
  getSearchKey,
  getSelectedIds,
  useAppSelector,
  ProductVariants,
  getCurrentChannel,
  updateSelectedIds,
  clearAppliedFilter,
} from '@zonofi/seller-rtk-store';
import {
  SVGS,
  colors,
  Strings,
  globalStyles,
  ACTUAL_WIDTH,
  ACTUAL_HEIGHT,
  usePagination,
  ZONOAPPROUTES,
  getMetricValue,
  EmptyStateView,
  HeaderWithSteps,
  NextActionButton,
  ProductsInfoCard,
  useGetHeaderText,
  useGetProductsList,
  CampaignStackNavProps,
} from '@zonofi/zono-app';
import { isEmpty, startCase } from 'lodash';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { useIsFocused } from '@react-navigation/native';

export const CampaignProductScreen: React.FC<
  CampaignStackNavProps<'CampaignProductScreen'>
> = ({ navigation }) => {
  const ShimmerView = createShimmerPlaceholder(LinearGradient);

  const channel = useAppSelector(getCurrentChannel);
  const selectedProductIds = useAppSelector(getSelectedIds);
  const subHeaderText = useGetHeaderText().subHeaderText;
  const searchKey = useAppSelector(getSearchKey);

  const { channelName, customerId } = channel || {};
  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();

  const [productsList, setProductsList] = useState<ProductVariants[]>([]);
  const [lastPageNo, setLastPageNo] = useState<number | null>(null);
  const [isSearchBarVisible, setIsSearchBarVisible] = useState(false);
  const isFocus = useIsFocused();

  const onGoBack = () => {
    navigation.goBack();
  };

  useEffect(() => {
    dispatch(clearAppliedFilter());
    resetPageNo();
  }, []);

  const { productsResponse } = useGetProductsList({
    pageNo: pageNo,
    resetPageNo: resetPageNo,
    customerId: customerId,
    ...(isFocus && searchKey ? { searchKey } : {}),
    isSearchPaginated: true,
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
        if (currentPageNo === 1) {
          return productsResponse.data?.products ?? [];
        } else {
          if (currentPageNo !== lastPageNo) {
            return [...prevData, ...(productsResponse.data?.products ?? [])];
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

  const onContinuePress = () => {
    channelName
      ? navigation.navigate(ZONOAPPROUTES.CAMPAIGN_REVIEW_VIA_TEMPLATE)
      : navigation.navigate(ZONOAPPROUTES.CAMPAIGN_CUSTOMER_SCREEN);
  };

  const toggleSearchBar = () => {
    setIsSearchBarVisible((prev) => !prev);
  };

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <HeaderWithSteps
        headerText={Strings.CREATE_CAMPAIGN}
        currentStep={3}
        onGoBack={onGoBack}
        onSearchClick={!isSearchBarVisible && toggleSearchBar}
        onRemoveSearch={isSearchBarVisible && toggleSearchBar}
        showSearchBar={isSearchBarVisible}
        searchPlaceHolder={Strings.SEARCH_PRODUCTS}
        onCancelPress={toggleSearchBar}
        subHeaderText={
          channelName ? `${Strings.THREADS} / ${channelName}` : subHeaderText
        }
      />
      <View style={[globalStyles.mH16, globalStyles.mT14, globalStyles.flex1]}>
        {pageNo === 1 && config.loading ? (
          Array(8)
            .fill(0)
            .map((_, index) => (
              <ShimmerView
                key={index}
                height={ACTUAL_HEIGHT * 0.13}
                width={ACTUAL_WIDTH * 0.92}
                visible={false}
                shimmerStyle={[globalStyles.borderRd8, globalStyles.mT10]}
              />
            ))
        ) : (
          <FlatList
            data={productsList}
            keyExtractor={(item) => item?.id?.toString()}
            renderItem={({ item, index }) => (
              <ProductsInfoCard
                item={item}
                key={index}
                isHideAddToCartOrOrder
                showPriceText
                screen={'product'}
                onProductItemPress={() => {
                  dispatch(updateSelectedIds(Number(item?.productVariantId)));
                }}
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
        )}
      </View>
      {selectedProductIds?.length > 0 && (
        <View style={[globalStyles.pB16]}>
          <NextActionButton
            rightActionText={Strings.CONTINUE}
            leftText={`${getMetricValue(
              selectedProductIds?.length
            )} ${startCase(Strings.SELELCTED)}`}
            onNextActionPress={onContinuePress}
            showLoader={false}
          />
        </View>
      )}
    </View>
  );
};
