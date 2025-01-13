import {
  ProductVariants,
  dispatch,
  getCurrentChannel,
  getSelectedIds,
  removeSelectedIds,
  updateSelectedIds,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  CampaignStackNavProps,
  EmptyStateView,
  HeaderWithSteps,
  NextActionButton,
  ProductsInfoCard,
  SVGS,
  Strings,
  colors,
  getMetricValue,
  globalStyles,
  useGetHeaderText,
  useGetProductsList,
  usePagination,
} from '@zonofi/zono-app';
import { isEmpty, startCase } from 'lodash';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';

export const CampaignProductScreen: React.FC<
  CampaignStackNavProps<'CampaignProductScreen'>
> = ({ navigation }) => {
  const ShimmerView = createShimmerPlaceholder(LinearGradient);

  const channel = useAppSelector(getCurrentChannel);
  const selectedProduct = useAppSelector(getSelectedIds);
  const subHeaderText = useGetHeaderText().subHeaderText;

  const { channelName, customerId } = channel || {};
  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();

  const [productsList, setProductsList] = useState<ProductVariants[]>([]);
  const [lastPageNo, setLastPageNo] = useState<number | null>(null);

  const onGoBack = () => {
    navigation.goBack();
  };

  const { productsResponse } = useGetProductsList({
    pageNo: pageNo,
    resetPageNo: resetPageNo,
    customerId: customerId,
  });

  useEffect(() => {
    resetPageNo();
    return () => {
      dispatch(removeSelectedIds());
    };
  }, []);

  useEffect(() => {
    if (
      !config.loading &&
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

  const onContinuePress = () => {};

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
            onEndReachedThreshold={0.2}
            onEndReached={handleEndReached}
          />
        )}
      </View>
      {selectedProduct?.length > 0 && (
        <View style={[globalStyles.pB16]}>
          <NextActionButton
            rightActionText={Strings.CONTINUE}
            leftText={`${getMetricValue(selectedProduct?.length)} ${startCase(
              Strings.SELELCTED
            )}`}
            onNextActionPress={onContinuePress}
            showLoader={false}
          />
        </View>
      )}
    </View>
  );
};
