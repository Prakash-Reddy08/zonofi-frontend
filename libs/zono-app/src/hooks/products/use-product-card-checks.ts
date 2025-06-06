import { useMemo } from 'react';
import {
  useAppSelector,
  getCatalogConfig,
  useGetLoggedInUserType,
  getSelectedIds,
} from '@zonofi/seller-rtk-store';
import { CatalogueView, ProductVariants } from '@zonofi/seller-rtk-store';
import { InviteUserType, ProductCardType } from '../../types';
import { useGetIsUserPermitted } from '../get-is-user-permitted';

interface ProductCardChecksParams {
  item: ProductVariants;
  type: ProductCardType;
  isHideAddToCartOrOrder?: boolean;
}

export const useProductCardChecks = ({
  item,
  type,
  isHideAddToCartOrOrder,
}: ProductCardChecksParams) => {
  const selectedProductIds = useAppSelector(getSelectedIds);

  const isDistributor = useGetLoggedInUserType() === InviteUserType.DISTRIBUTOR;
  const isUserPermittedToEditPrice = useGetIsUserPermitted([
    'sales_order_price_edit',
  ]);

  const catalogueConfg = useAppSelector(getCatalogConfig);

  const showImageViaConfig = useMemo(
    () => catalogueConfg === CatalogueView.ListWithImagesView,
    [catalogueConfg]
  );

  const isAddToCart = useMemo(
    () =>
      !isHideAddToCartOrOrder &&
      !item?.isLocked &&
      (type === ProductCardType.CART || type === ProductCardType.CATALOGUE),
    [isHideAddToCartOrOrder, item?.isLocked, type]
  );

  const isAddToOrder = useMemo(
    () =>
      !isHideAddToCartOrOrder &&
      !item?.isLocked &&
      type === ProductCardType.ORDER,
    [isHideAddToCartOrOrder, item?.isLocked, type]
  );

  const isUnMappedProduct = useMemo(
    () => !item?.productVariantId,
    [item?.productVariantId]
  );

  const isPriceOrDiscountEdit = useMemo(
    () =>
      !isDistributor &&
      isUserPermittedToEditPrice &&
      Boolean(item?.productVariantId) &&
      type === ProductCardType.CART,
    [isDistributor, isUserPermittedToEditPrice, item?.productVariantId, type]
  );

  return {
    showImageViaConfig,
    isAddToCart,
    isAddToOrder,
    isUnMappedProduct,
    isPriceOrDiscountEdit,
    selectedProductIds,
  };
};
