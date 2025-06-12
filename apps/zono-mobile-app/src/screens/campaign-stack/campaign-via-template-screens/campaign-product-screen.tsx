import React, { useCallback, useRef, useState } from 'react';
import { FlatList, View } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import { useFocusEffect } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  dispatch,
  useAppSelector,
  getCurrentChannel,
  updateSelectedIds,
  showToast,
  ErrorVariants,
  useRemoveProductFromCampaignMutation,
  getWorkspaceId,
  MobileSiftScreen,
  TreeFilterKeys,
  updateMobileFiltersByScreen,
  clearMobileAppliedFiltersByScreen,
  getSelectedIds,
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
  useGetHeaderText,
  CampaignStackNavProps,
  useAllPaginatedProductList,
  useCampaignProduct,
  CampaignProductsView,
  AddCampaignProductsModal,
  useNewCreateCampaignApi,
  ScreenWrapper,
  ChipFilter,
  ProductCard,
} from '@zonofi/zono-app';

const ShimmerView = createShimmerPlaceholder(LinearGradient);

export const CampaignProductScreen: React.FC<
  CampaignStackNavProps<'CampaignProductScreen'>
> = ({ navigation, route }) => {
  // Constants and Refs
  const { campaignId = '', isEdit = false } = route?.params ?? {};
  const addProductModalRef = useRef<BottomSheetModal>(null);

  // Selectors and Hooks
  const channel = useAppSelector(getCurrentChannel);
  const subHeaderText = useGetHeaderText().subHeaderText;
  const workspaceId = useAppSelector(getWorkspaceId);
  const productSelectedIds = useAppSelector(getSelectedIds);
  const { channelName } = channel || {};

  // State
  const [isSearchBarVisible, setIsSearchBarVisible] = useState(false);
  const [localSelectedProductIds, setLocalSelectedProductIds] = useState<
    number[]
  >([]);

  // API Hooks
  const { createCampaignViaTemplate, isLoading: addProductLoading } =
    useNewCreateCampaignApi();
  const { productsList, isLoading, isPaginatedLoading, handleEndReached } =
    useAllPaginatedProductList(isEdit);
  const {
    productVariantsData,
    pageNo: productPageNo,
    config: productConfig,
    handleProductEndReached,
    productCount,
    fetchCampaignProductApiCall,
    resetPageNo,
  } = useCampaignProduct(campaignId, 1);
  const [removeProductFromCampaign, removeProductFromCampaignResponse] =
    useRemoveProductFromCampaignMutation();

  // Handlers
  const onGoBack = () => navigation.goBack();

  const toggleSearchBar = () => setIsSearchBarVisible((prev) => !prev);

  const onAddPress = () => {
    setLocalSelectedProductIds([]);
    addProductModalRef.current?.present();
  };

  const onContinuePress = () => {
    const routeName = channelName
      ? ZONOAPPROUTES.CAMPAIGN_REVIEW_VIA_TEMPLATE
      : ZONOAPPROUTES.CAMPAIGN_CUSTOMER_SCREEN;

    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.CAMPAIGN_STACK, {
      screen: routeName,
      params: { campaignId, isEdit },
    });
  };

  const handleProductSelection = (id: number | number[]) => {
    setLocalSelectedProductIds((prev) => {
      const ids = Array.isArray(id) ? id : [id];
      return ids.reduce(
        (acc, productId) =>
          prev.includes(productId)
            ? acc.filter((pId) => pId !== productId)
            : [...acc, productId],
        [...prev]
      );
    });
  };

  const handleProductRemoval = async (id: number | number[]) => {
    const productVariantIds = Array.isArray(id) ? id : [id];

    try {
      const { message } = await removeProductFromCampaign({
        campaignId,
        sellerWorkspaceId: workspaceId,
        productVariantIds,
      }).unwrap();

      resetPageNo();
      fetchCampaignProductApiCall(campaignId);
      handleProductSelection(id);
      dispatch(updateSelectedIds(id));

      dispatch(
        showToast({
          type: ErrorVariants.SUCCESS,
          message,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
    } catch {
      showErrorToast();
    }
  };

  const handleAddProducts = (ids: number[]) => {
    createCampaignViaTemplate(
      {
        sendNow: false,
        productIds: ids,
        campaignId,
      },
      () => {
        resetPageNo();
        addProductModalRef.current?.close();
        fetchCampaignProductApiCall(campaignId);
        setLocalSelectedProductIds([]);
        showSuccessToast(`${getMetricValue(ids.length)} Products Added`);
      },
      showErrorToast
    );
  };

  const showSuccessToast = (message: string) => {
    dispatch(
      showToast({
        type: ErrorVariants.SUCCESS,
        message,
        canDisplay: true,
        responseStatus: 'Success',
      })
    );
  };

  const showErrorToast = () => {
    dispatch(
      showToast({
        type: ErrorVariants.DANGER,
        message: Strings.SOMETHING_WENT_WRONG,
        canDisplay: true,
        responseStatus: 'Error',
      })
    );
  };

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
    const selectedIds =
      localSelectedProductIds?.length > 0
        ? localSelectedProductIds
        : productSelectedIds;

    const count = selectedIds.length;
    const isMultiple = count > 1;
    const text = `${getMetricValue(count)} ${
      isMultiple ? Strings.PRODUCTS_SELECTED : Strings.PRODUCT_SELECTED
    }`;

    return (
      <View style={[globalStyles.pB16]}>
        <NextActionButton
          rightActionText={
            localSelectedProductIds?.length > 0 ? Strings.DELETE : Strings.NEXT
          }
          leftText={text}
          onNextActionPress={
            localSelectedProductIds?.length > 0
              ? () => handleProductRemoval(localSelectedProductIds)
              : onContinuePress
          }
          showLoader={
            localSelectedProductIds?.length > 0
              ? removeProductFromCampaignResponse.isLoading
              : false
          }
        />
      </View>
    );
  };

  return (
    <ScreenWrapper
      containerStyle={[{ backgroundColor: colors['lightTheme'].background }]}
    >
      <HeaderWithSteps
        headerText={isEdit ? Strings.EDIT_CAMPAIGN : Strings.CREATE_CAMPAIGN}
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

        {isEdit ? (
          <CampaignProductsView
            productVariantsData={productVariantsData}
            pageNo={productPageNo}
            productCount={productCount}
            isLoading={productConfig?.loading}
            isPaging={productConfig?.paginatedLoading}
            handleEndReached={handleProductEndReached}
            needSearchIcon={false}
            onAddPress={onAddPress}
            isEdit={isEdit}
            onRemovePress={handleProductRemoval}
            onProductItemPress={handleProductSelection}
            checkMode="toggle"
            toggleProductIds={localSelectedProductIds}
          />
        ) : (
          <View style={[globalStyles.mH16]}>
            {isLoading ? (
              renderShimmerLoader()
            ) : (
              <FlatList
                data={productsList}
                keyExtractor={(item) => item?.id?.toString()}
                renderItem={({ item }) => (
                  <ProductCard
                    item={item}
                    onProductCardPress={() =>
                      dispatch(
                        updateSelectedIds(Number(item?.productVariantId))
                      )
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
        )}
      </View>

      {renderFooterButton()}

      <AddCampaignProductsModal
        ref={addProductModalRef}
        closeModal={() => {
          setLocalSelectedProductIds([]);
          addProductModalRef?.current?.close();
        }}
        onAddCampaignProuducts={handleAddProducts}
        showLoader={addProductLoading}
        toggleProductIds={localSelectedProductIds}
        onProductPress={handleProductSelection}
        onClearAllPress={() => setLocalSelectedProductIds([])}
      />
    </ScreenWrapper>
  );
};
