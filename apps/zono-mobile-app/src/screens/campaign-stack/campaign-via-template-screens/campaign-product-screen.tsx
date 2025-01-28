import React, { useState } from 'react';
import { ActivityIndicator, FlatList, View } from 'react-native';
import {
  dispatch,
  getSelectedIds,
  useAppSelector,
  getCurrentChannel,
  updateSelectedIds,
} from '@zonofi/seller-rtk-store';
import {
  SVGS,
  colors,
  Strings,
  globalStyles,
  ACTUAL_WIDTH,
  ACTUAL_HEIGHT,
  ZONOAPPROUTES,
  getMetricValue,
  EmptyStateView,
  HeaderWithSteps,
  NextActionButton,
  ProductsInfoCard,
  useGetHeaderText,
  CampaignStackNavProps,
  useAllPaginatedProductList,
} from '@zonofi/zono-app';
import { startCase } from 'lodash';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';

export const CampaignProductScreen: React.FC<
  CampaignStackNavProps<'CampaignProductScreen'>
> = ({ navigation, route }) => {
  const ShimmerView = createShimmerPlaceholder(LinearGradient);
  const { campaignId = '', isEdit = false } = route?.params ?? {};

  const channel = useAppSelector(getCurrentChannel);
  const selectedProductIds = useAppSelector(getSelectedIds);
  const subHeaderText = useGetHeaderText().subHeaderText;
  const { channelName } = channel || {};
  const { productsList, isLoading, isPaginatedLoading, handleEndReached } =
    useAllPaginatedProductList();

  const [isSearchBarVisible, setIsSearchBarVisible] = useState(false);

  const onGoBack = () => {
    navigation.goBack();
  };

  const onContinuePress = () => {
    channelName
      ? navigation.navigate(ZONOAPPROUTES.CAMPAIGN_REVIEW_VIA_TEMPLATE)
      : //@ts-ignore
        navigation.navigate(ZONOAPPROUTES.CAMPAIGN_STACK, {
          screen: ZONOAPPROUTES.CAMPAIGN_CUSTOMER_SCREEN,
          params: { campaignId, isEdit },
        });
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
        {isLoading ? (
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
        ) : isEdit ? (
          <></>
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
              isPaginatedLoading ? (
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
