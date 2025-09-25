import { useCallback, useEffect, useRef, useState } from 'react';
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
import { usePagination } from '../../../helpers';
import { isEmpty, uniqBy } from 'lodash';
import { useFocusEffect } from '@react-navigation/native';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

export const useCampaignProduct = (campaignId: string) => {
  const addProductModalRef = useRef<BottomSheetModal>(null);

  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const sellerWorkspaceId =
    selectedPrincipal?.principalWorkspaceId || workspaceId;
  const searchKey = useAppSelector(getSearchKey);
  const selectedProductItems = useAppSelector(getSelectedIds);

  const [isSelectedAll, setIsSelectedAll] = useState(false);
  const [campaignProduct, setCampaignProduct] = useState<ProductVariants[]>([]);
  const [localSelectedProductIds, setLocalSelectedProductIds] = useState<
    number[]
  >([]);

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

  const handleProductSelection = useCallback((id: number) => {
    setLocalSelectedProductIds((prevIds) => {
      if (prevIds.includes(id)) {
        return prevIds.filter((item) => item !== id);
      } else {
        return [...prevIds, id];
      }
    });
  }, []);

  const onAddProductPress = useCallback(() => {
    if (campaignProduct.length > 0) {
      const productDataIds = campaignProduct
        .map((item) => item?.productVariantId)
        .filter((id): id is number => id !== undefined);

      dispatch(updateSelectedIds(productDataIds));
    }

    setLocalSelectedProductIds([]);
    addProductModalRef.current?.present();
  }, [campaignProduct]);

  const handleAddProducts = () => {};

  return {
    campaignProduct,
    isSelectedAll,
    onSelectAllPress,
    handleEndReached,
    onDeletePress,
    onClearAllPress,
    onAddProductPress,
    isLoading: pageNo === 1 && config.loading,
    pageLoading: pageNo !== 1 && config.paginatedLoading,
    deleteLoader: removeProductFromCampaignResponse.isLoading,
    addProductModalRef,
    localSelectedProductIds,
    setLocalSelectedProductIds,
    handleProductSelection,
    handleAddProducts,
  };
};
