import React, { useCallback, useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
import {
  useGetCampaignProductsMutation,
  dispatch,
  ErrorVariants,
  getSearchKey,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  showToast,
  useAppSelector,
  Product,
  ProductVariants,
  getSelectedIds,
  updateSelectedIds,
  removeSelectedIds,
  useRemoveProductFromCampaignMutation,
} from '@zonofi/seller-rtk-store';
import { ListShimmerLoader, Text, TouchableEvent } from '../../../common';
import { colors, globalStyles } from '../../../styles';
import { SVGS } from '../../../assets';
import { Strings } from '../../../locales';
import { usePagination } from '../../../helpers';
import { isEmpty, uniqBy } from 'lodash';
import { ActivityIndicator } from 'react-native-paper';
import { ProductCard } from '../../../quick-links-stack';
import { useFocusEffect } from '@react-navigation/native';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../../constants';

interface CampaignProductViewProps {
  campaignId: string;
}

export const CampaignProductView: React.FC<CampaignProductViewProps> = ({
  campaignId,
}) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const sellerWorkspaceId =
    selectedPrincipal?.principalWorkspaceId || workspaceId;
  const searchKey = useAppSelector(getSearchKey);
  const selectedProductItems = useAppSelector(getSelectedIds);

  const [isSelectedAll, setIsSelectedAll] = useState(false);
  const [campaignProduct, setCampaignProduct] = useState<ProductVariants[]>([]);
  const [fetchCampaignProduct, campaignProductsResponse] =
    useGetCampaignProductsMutation();
  const [removeProductFromCampaign, removeProductFromCampaignResponse] =
    useRemoveProductFromCampaignMutation();

  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(removeSelectedIds());
      };
    }, [])
  );

  useEffect(() => {
    resetPageNo();
    setCampaignProduct([]);
  }, [searchKey]);

  const fetchCampaignProductApi = useCallback(() => {
    fetchCampaignProduct({
      campaignId,
      workspaceId: workspaceId,
      pageNo: pageNo,
      pageSize: 20,
      sellerWorkspaceId: sellerWorkspaceId || workspaceId,
      ...(searchKey ? { searchKey } : {}),
    });
  }, [campaignId, pageNo, searchKey]);

  useEffect(() => {
    if (!campaignId) return;
    fetchCampaignProductApi();
  }, [campaignId, pageNo, searchKey]);

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      campaignProductsResponse.isSuccess &&
      campaignProductsResponse.data?.data?.products
    ) {
      const campaignProducts = campaignProductsResponse.data.data?.products;

      const variants = campaignProducts.flatMap(
        (p: Product) => p.productVariants || []
      );

      setCampaignProduct((prev) =>
        pageNo === 1
          ? variants
          : uniqBy([...prev, ...variants], 'productVariantId')
      );
    }
  }, [campaignProductsResponse, pageNo, config]);

  useEffect(() => {
    paginate(
      campaignProductsResponse,
      campaignProductsResponse?.data?.data?.products,
      () => {}
    );
  }, [campaignProductsResponse]);

  const handleEndReached = () => {
    if (!isEmpty(campaignProductsResponse?.data?.data?.products)) nextPage();
  };

  const onSelectAllPress = useCallback(() => {
    if (isSelectedAll) {
      setIsSelectedAll(false);
      dispatch(removeSelectedIds());
    } else {
      setIsSelectedAll(true);
      const allIds = campaignProduct.map((item) => item.productVariantId);
      allIds.forEach((productVariantId) => {
        if (!selectedProductItems.includes(Number(productVariantId))) {
          dispatch(updateSelectedIds(Number(productVariantId)));
        }
      });
    }
  }, [isSelectedAll, campaignProduct, selectedProductItems]);

  const onClearAllPress = () => {
    setIsSelectedAll(false);
    dispatch(removeSelectedIds());
  };

  const onDeletePress = useCallback(
    (type: 'single' | 'multi', item?: ProductVariants) => {
      let productIds: number[] = [];
      if (type === 'single' && item?.productVariantId) {
        productIds = [item.productVariantId];
      } else if (type === 'multi') {
        productIds = selectedProductItems;
      }

      removeProductFromCampaign({
        campaignId,
        sellerWorkspaceId: workspaceId,
        productVariantIds: productIds,
      });
    },
    [campaignId, selectedProductItems]
  );

  useEffect(() => {
    if (
      removeProductFromCampaignResponse.isSuccess &&
      removeProductFromCampaignResponse.data
    ) {
      dispatch(
        showToast({
          message: `Product(s) Removed Successfully`,
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
      dispatch(removeSelectedIds());
      fetchCampaignProductApi();
    }
  }, [removeProductFromCampaignResponse]);

  return (
    <>
      <View style={[globalStyles.flex1]}>
        <View
          style={[
            globalStyles.flexRowAlCenterJcSpaceBetn,
            globalStyles.pV12,
            globalStyles.pH16,
          ]}
        >
          <Text
            style={[
              globalStyles.ttHovesMedium14,
              { color: colors['lightTheme'].black },
            ]}
          >
            {'Latest Product Wise Summary'}
          </Text>

          <TouchableEvent onPress={() => {}}>
            <SVGS.AddBlackBackground />
          </TouchableEvent>
        </View>

        {pageNo === 1 && config.loading ? (
          <ListShimmerLoader
            height={ACTUAL_HEIGHT * 0.14}
            width={ACTUAL_WIDTH * 0.95}
          />
        ) : (
          <>
            <View
              style={[
                globalStyles.mH10,
                globalStyles.borderRd12,
                globalStyles.pL20,
                globalStyles.pR16,
                globalStyles.pV20,
                globalStyles.mB8,
                { backgroundColor: colors['lightTheme'].white },
              ]}
            >
              <View>
                <View style={[isSelectedAll && globalStyles.flexRowAlCenter]}>
                  <TouchableEvent
                    style={[globalStyles.flexRowAlCenter]}
                    onPress={onSelectAllPress}
                  >
                    {isSelectedAll ? (
                      <SVGS.SelectedMinusBox />
                    ) : (
                      <SVGS.SquareUnselected />
                    )}

                    {!isSelectedAll && (
                      <Text
                        style={[
                          globalStyles.ttHovesMedium14,
                          globalStyles.mL16,
                          { color: colors['lightTheme'].black },
                        ]}
                      >
                        {Strings.SELECT_ALL}
                      </Text>
                    )}
                  </TouchableEvent>
                  {isSelectedAll && (
                    <View
                      style={[
                        globalStyles.flexRowAlCenter,
                        globalStyles.mL16,
                        globalStyles.gap4,
                      ]}
                    >
                      <Text
                        style={[
                          globalStyles.ttHovesMedium14,
                          { color: colors['lightTheme'].black },
                        ]}
                      >{`${Strings.SELECTED_U} ${Strings.DOT_SEPERATOR_M}`}</Text>
                      <TouchableEvent onPress={onClearAllPress}>
                        <Text
                          style={[
                            globalStyles.ttHovesMedium14,
                            { color: colors['lightTheme'].red70Opacity },
                          ]}
                        >
                          {Strings.CLEAR_ALL}
                        </Text>
                      </TouchableEvent>
                    </View>
                  )}
                </View>
              </View>
            </View>
            <FlatList
              data={campaignProduct}
              renderItem={({ item }) => {
                return (
                  <ProductCard
                    key={item.productVariantId}
                    item={item}
                    isHideAddToCartOrOrder
                    showCheckBox
                    onProductCardPress={() =>
                      dispatch(
                        updateSelectedIds(Number(item?.productVariantId))
                      )
                    }
                    showRemove
                    onRemovePress={() => onDeletePress('single', item)}
                    removeIconFill={
                      isSelectedAll
                        ? colors['lightTheme'].ashGray
                        : colors['lightTheme'].red70Opacity
                    }
                  />
                );
              }}
              keyExtractor={(item, index) =>
                item?.productVariantId?.toString() ?? index.toString()
              }
              onEndReached={handleEndReached}
              onEndReachedThreshold={0.3}
              contentContainerStyle={{
                ...globalStyles.pH10,
                ...globalStyles.pB100,
              }}
              showsVerticalScrollIndicator={false}
              ListFooterComponent={
                config.paginatedLoading && pageNo !== 1 ? (
                  <ActivityIndicator
                    size={'small'}
                    color={colors['lightTheme'].secondaryBlack}
                    style={[globalStyles.mV10]}
                  />
                ) : null
              }
            />
          </>
        )}

        {selectedProductItems.length > 0 && (
          <View
            style={[
              globalStyles.posAbsolute,
              globalStyles.posBottom0,
              globalStyles.posLeft0,
              globalStyles.posRight0,
              globalStyles.pH12,
              globalStyles.pV8,
              globalStyles.alCentJcCenter,
              { backgroundColor: colors['lightTheme'].white, elevation: 10 },
            ]}
          >
            <TouchableEvent
              onPress={() => onDeletePress('multi')}
              style={[
                removeProductFromCampaignResponse.isLoading
                  ? globalStyles.pV14
                  : globalStyles.pV10,
                globalStyles.borderRd12,
                globalStyles.borderWidth2,
                globalStyles.flexRowAlCenterJcCenter,
                {
                  borderColor: colors['lightTheme'].red70Opacity,
                  width: '100%',
                },
              ]}
            >
              {removeProductFromCampaignResponse.isLoading ? (
                <ActivityIndicator
                  size={20}
                  color={colors['lightTheme'].red70Opacity}
                />
              ) : (
                <>
                  <SVGS.RemoveThread />
                  <Text
                    style={[
                      globalStyles.ttHovesMedium16,
                      { color: colors['lightTheme'].red70Opacity },
                    ]}
                  >
                    {Strings.REMOVE}
                  </Text>
                </>
              )}
            </TouchableEvent>
          </View>
        )}
      </View>
    </>
  );
};
