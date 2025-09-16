import React, { useCallback, useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import { useFocusEffect } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import {
  dispatch,
  useAppSelector,
  getCurrentChannel,
  updateSelectedIds,
  MobileSiftScreen,
  TreeFilterKeys,
  updateMobileFiltersByScreen,
  clearMobileAppliedFiltersByScreen,
  getSelectedIds,
  useCreateCampaignMutation,
  getWorkspaceId,
} from '@zonofi/seller-rtk-store';
import {
  SVGS,
  colors,
  Strings,
  globalStyles,
  ACTUAL_WIDTH,
  ACTUAL_HEIGHT,
  ZONOAPPROUTES,
  EmptyStateView,
  HeaderWithSteps,
  useGetHeaderText,
  CampaignStackNavProps,
  useAllPaginatedProductList,
  ScreenWrapper,
  ChipFilter,
  ProductCard,
  DualButtonRow,
} from '@zonofi/zono-app';

const ShimmerView = createShimmerPlaceholder(LinearGradient);

export const CampaignProductScreen: React.FC<
  CampaignStackNavProps<'CampaignProductScreen'>
> = ({ navigation, route }) => {
  // Constants
  const { campaignId = '', isEdit = false } = route?.params ?? {};

  // Selectors and Hooks
  const channel = useAppSelector(getCurrentChannel);
  const subHeaderText = useGetHeaderText().subHeaderText;
  const productSelectedIds = useAppSelector(getSelectedIds);
  const { channelName, sellerWorkspaceId } = channel || {};
  const workspaceId = useAppSelector(getWorkspaceId);

  // State
  const [isSearchBarVisible, setIsSearchBarVisible] = useState(false);

  // API Hooks
  const { productsList, isLoading, isPaginatedLoading, handleEndReached } =
    useAllPaginatedProductList(isEdit);

  const [createCampaign, createCampaignResponse] = useCreateCampaignMutation();

  // Handlers
  const onGoBack = () => navigation.goBack();
  const toggleSearchBar = () => setIsSearchBarVisible((prev) => !prev);

  const onSkipPress = () => {
    const routeName = channelName
      ? ZONOAPPROUTES.CAMPAIGN_REVIEW_VIA_TEMPLATE
      : ZONOAPPROUTES.CAMPAIGN_CUSTOMER_SCREEN;

    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.CAMPAIGN_STACK, {
      screen: routeName,
      params: { campaignId, isEdit },
    });
  };

  const onProductNextPress = () => {
    const formData = new FormData();

    formData.append('id', campaignId);
    if (productSelectedIds.length > 0) {
      productSelectedIds.forEach((id) => {
        formData.append('productVariants[]', id.toString());
      });
    }
    // @ts-ignore
    formData.append('sendNow', false);

    createCampaign({
      workspaceId,
      sellerWorkspaceId: sellerWorkspaceId || workspaceId,
      body: formData,
    });
  };

  useEffect(() => {
    if (createCampaignResponse.isSuccess && createCampaignResponse.data) {
      onSkipPress();
    }
  }, [createCampaignResponse]);

  // Effects
  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(
          updateMobileFiltersByScreen({
            screen: MobileSiftScreen.PRODUCTS,
            filter: {
              treeFilter: {
                [TreeFilterKeys.Categories]: {
                  applyParent: false,
                  value: [],
                },
              },
            },
          })
        );
        dispatch(
          clearMobileAppliedFiltersByScreen({
            screen: MobileSiftScreen.PRODUCTS,
          })
        );
      };
    }, [])
  );

  // Render Helpers
  const renderShimmerLoader = () =>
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
      ));

  const renderFooterButton = () => {
    return (
      <View style={[globalStyles.pH16, globalStyles.pB10]}>
        <DualButtonRow
          leftButtonText={'Skip'}
          leftOnPress={onSkipPress}
          rightButtonText={Strings.NEXT}
          rightOnPress={onProductNextPress}
          rightProps={{
            disabled: productSelectedIds.length === 0,
          }}
          rightButtonStyle={{
            backgroundColor:
              productSelectedIds.length === 0
                ? colors['lightTheme'].dimGray
                : colors['lightTheme'].black,
          }}
          rightButtonLoader={createCampaignResponse.isLoading}
        />
      </View>
    );
  };

  return (
    <ScreenWrapper
      containerStyle={[{ backgroundColor: colors['lightTheme'].background }]}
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

      <View style={[globalStyles.flex1]}>
        <ChipFilter
          screen={MobileSiftScreen.PRODUCTS}
          filterKey={TreeFilterKeys.Categories}
        />

        <View style={[globalStyles.mH16]}>
          {isLoading ? (
            renderShimmerLoader()
          ) : (
            <FlatList
              data={productsList}
              keyExtractor={(_, index) => index?.toString()}
              renderItem={({ item }) => (
                <ProductCard
                  key={item?.productVariantId}
                  item={item}
                  onProductCardPress={() =>
                    dispatch(updateSelectedIds(Number(item?.productVariantId)))
                  }
                  showCheckBox
                  isHideAddToCartOrOrder
                />
              )}
              showsVerticalScrollIndicator={false}
              ListFooterComponent={
                isPaginatedLoading ? (
                  <ActivityIndicator
                    size={'small'}
                    color={colors['lightTheme'].secondaryBlack}
                  />
                ) : null
              }
              contentContainerStyle={[globalStyles.pB200]}
              ListEmptyComponent={
                !isLoading && (
                  <EmptyStateView
                    icon={<SVGS.NoProduct />}
                    headerText={Strings.NO_PRODUCT}
                  />
                )
              }
              onEndReachedThreshold={0.3}
              onEndReached={handleEndReached}
              keyboardShouldPersistTaps="handled"
            />
          )}
        </View>
      </View>

      {renderFooterButton()}
    </ScreenWrapper>
  );
};
