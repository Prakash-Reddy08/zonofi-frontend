import React, { useCallback, useRef, useState } from 'react';
import { FlatList, View } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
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
  GradientButton,
  ScreenWrapper,
  ChipFilter,
  ProductCard,
} from '@zonofi/zono-app';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useFocusEffect } from '@react-navigation/native';

export const CampaignProductScreen: React.FC<
  CampaignStackNavProps<'CampaignProductScreen'>
> = ({ navigation, route }) => {
  const ShimmerView = createShimmerPlaceholder(LinearGradient);
  const { campaignId = '', isEdit = false } = route?.params ?? {};

  const addProductModalRef = useRef<BottomSheetModal>(null);
  const channel = useAppSelector(getCurrentChannel);
  const subHeaderText = useGetHeaderText().subHeaderText;
  const workspaceId = useAppSelector(getWorkspaceId);
  const productSelectedIds = useAppSelector(getSelectedIds);
  const { channelName } = channel || {};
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

  const [isSearchBarVisible, setIsSearchBarVisible] = useState(false);
  const [localSelectedProductIds, setLocalSelectedProductIds] = useState<
    number[]
  >([]);

  const onGoBack = () => {
    navigation.goBack();
  };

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

  const onContinuePress = () => {
    channelName
      ? //@ts-ignore
        navigation.navigate(ZONOAPPROUTES.CAMPAIGN_STACK, {
          screen: ZONOAPPROUTES.CAMPAIGN_REVIEW_VIA_TEMPLATE,
          params: { campaignId, isEdit },
        })
      : //@ts-ignore
        navigation.navigate(ZONOAPPROUTES.CAMPAIGN_STACK, {
          screen: ZONOAPPROUTES.CAMPAIGN_CUSTOMER_SCREEN,
          params: { campaignId, isEdit },
        });
  };

  const toggleSearchBar = () => {
    setIsSearchBarVisible((prev) => !prev);
  };

  const onAddPress = () => {
    setLocalSelectedProductIds([]);
    addProductModalRef.current?.present();
  };

  const onAddCampaignProductPress = (ids: number[]) => {
    const payload = {
      sendNow: false,
      productIds: ids,
      campaignId,
    };
    createCampaignViaTemplate(
      payload,
      (response) => onSuccess(ids),
      (error) => onError()
    );
  };

  const onSuccess = (ids: number[]) => {
    resetPageNo();
    addProductModalRef.current?.close();
    fetchCampaignProductApiCall(campaignId);
    setLocalSelectedProductIds([]);
    dispatch(
      showToast({
        type: ErrorVariants.SUCCESS,
        message: `${getMetricValue(ids.length)} Products Added`,
        canDisplay: true,
        responseStatus: 'Success',
      })
    );
  };

  const onError = () => {
    dispatch(
      showToast({
        type: ErrorVariants.DANGER,
        message: Strings.SOMETHING_WENT_WRONG,
        canDisplay: true,
        responseStatus: 'Error',
      })
    );
  };

  const onProductPressFromModal = (id: number | number[]) => {
    if (Array.isArray(id)) {
      setLocalSelectedProductIds((prevSelectedIds) => {
        const newSelectedIds = [...prevSelectedIds];
        id.forEach((productId) => {
          if (newSelectedIds.includes(productId)) {
            newSelectedIds.splice(newSelectedIds.indexOf(productId), 1);
          } else {
            newSelectedIds.push(productId);
          }
        });
        return newSelectedIds;
      });
    } else {
      setLocalSelectedProductIds((prevSelectedIds) => {
        if (prevSelectedIds.includes(id)) {
          return prevSelectedIds.filter((productId) => productId !== id);
        } else {
          return [...prevSelectedIds, id];
        }
      });
    }
  };

  const onRemovePress = (id: number | number[]) => {
    const productVariantIds = Array.isArray(id) ? id : [id];

    removeProductFromCampaign({
      campaignId,
      sellerWorkspaceId: workspaceId,
      productVariantIds: productVariantIds,
    })
      .unwrap()
      .then(({ message }) => {
        resetPageNo();
        fetchCampaignProductApiCall(campaignId);
        onProductPressFromModal(id);
        dispatch(updateSelectedIds(id));
        dispatch(
          showToast({
            type: ErrorVariants.SUCCESS,
            message: message,
            canDisplay: true,
            responseStatus: 'Success',
          })
        );
      })
      .catch(() => {
        onError();
      });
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
            onRemovePress={onRemovePress}
            onProductItemPress={(id) => onProductPressFromModal(id)}
            checkMode={'toggle'}
            toggleProductIds={localSelectedProductIds}
          />
        ) : (
          <View style={[globalStyles.mH16]}>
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
            ) : (
              <FlatList
                data={productsList}
                keyExtractor={(item) => item?.id?.toString()}
                renderItem={({ item, index }) => (
                  <ProductCard
                    key={item.productVariantId}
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
                ListEmptyComponent={() =>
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

      {localSelectedProductIds?.length > 0 ? (
        <View style={[globalStyles.pB16]}>
          <NextActionButton
            rightActionText={Strings.DELETE}
            leftText={`${getMetricValue(localSelectedProductIds?.length)} ${
              localSelectedProductIds?.length > 1
                ? Strings.PRODUCTS_SELECTED
                : Strings.PRODUCT_SELECTED
            }`}
            onNextActionPress={() => onRemovePress(localSelectedProductIds)}
            showLoader={removeProductFromCampaignResponse.isLoading}
          />
        </View>
      ) : (
        <View style={[globalStyles.pB16]}>
          <NextActionButton
            rightActionText={Strings.NEXT}
            leftText={`${getMetricValue(productSelectedIds?.length)} ${
              productSelectedIds?.length > 1
                ? Strings.PRODUCTS_SELECTED
                : Strings.PRODUCT_SELECTED
            }`}
            onNextActionPress={onContinuePress}
            showLoader={false}
          />
        </View>
      )}

      <AddCampaignProductsModal
        ref={addProductModalRef}
        closeModal={() => {
          setLocalSelectedProductIds([]);
          addProductModalRef?.current?.close();
        }}
        onAddCampaignProuducts={(ids) => onAddCampaignProductPress(ids)}
        showLoader={addProductLoading}
        toggleProductIds={localSelectedProductIds}
        onProductPress={(id) => onProductPressFromModal(id)}
        onClearAllPress={() => setLocalSelectedProductIds([])}
      />
    </ScreenWrapper>
  );
};
