import React, { useMemo } from 'react';
import './cart-card.scss';
import {
  CatalogueView,
  getCatalogConfig,
  ProductCardVariant,
  ProductVariant,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { ProductImage } from '../../components';
import { CategoryTags } from '../../product/category-tags';
import { OrderProductActionType } from '../../constants';
import { ProductPriceUpdateMap } from '../../types';
import { ProductFacets } from '../../product/product-facets/product-facets';
import { ProductSegments } from '../../product/product-segments/product-segments';
import { CartActions } from '../cart-actions/cart-actions';
import { CartMeta } from './cart-meta';
import { PromotionsList } from './cart-promotion-list';

interface CartCardProps {
  variant: ProductCardVariant;
  product: ProductVariant;
  onAddProductPress?: (productVariant: ProductVariant) => void;
  onReplaceProductPress?: (productVariant: ProductVariant) => void;
  onProductRemoveAndUpdate?: (
    productVariant: ProductVariant,
    type?: OrderProductActionType
  ) => void;
  updatedProducts?: ProductPriceUpdateMap;
}

// Constants for better maintainability
const ORDER_FLOW_VARIANTS = [
  ProductCardVariant.ORDER_ADD,
  ProductCardVariant.ORDER_REPLACE,
  ProductCardVariant.ORDER_MAP,
  ProductCardVariant.ADD_TO_OFFLINE_CART,
];

const PRODUCT_LISTING_VARIANTS = [
  ProductCardVariant.STOCK,
  ProductCardVariant.SHARE_PRODUCT,
  ProductCardVariant.VIEW_PRODUCT,
];

const CREATE_ORDER_FLOW = [ProductCardVariant.CUSTOMER_CART];

export const CartCard: React.FC<CartCardProps> = ({
  variant,
  product,
  onAddProductPress,
  onReplaceProductPress,
  onProductRemoveAndUpdate,
  updatedProducts,
}) => {
  const catalogueConfig = useAppSelector(getCatalogConfig);

  // Memoized computed values
  const showImage = useMemo(
    () => catalogueConfig === CatalogueView.ListWithImagesView,
    [catalogueConfig]
  );

  const imageUrl = useMemo(
    () => product?.assets?.[0]?.redirectUrl,
    [product?.assets]
  );

  const currentProduct = useMemo(
    () => updatedProducts?.[product.id.toString()],
    [updatedProducts, product.id]
  );

  const initialPrice = useMemo(() => {
    const price = currentProduct?.price ?? product?.price ?? 0;
    return price;
  }, [currentProduct?.price, product?.price]);

  const isOrderFlow = useMemo(
    () => ORDER_FLOW_VARIANTS.includes(variant),
    [variant]
  );

  const isProductListing = useMemo(
    () => PRODUCT_LISTING_VARIANTS.includes(variant),
    [variant]
  );

  const isProductPricing = useMemo(
    () => isProductListing || variant === ProductCardVariant.EDIT_PRICE,
    [isProductListing, variant]
  );

  const isCreateOrderFlow = useMemo(
    () => CREATE_ORDER_FLOW.includes(variant),
    [variant]
  );

  // Simple render functions (keep these as they're short and tightly coupled)
  const renderOrderFlowContent = () => {
    if (!isOrderFlow && !isCreateOrderFlow) return null;

    return (
      <>
        <CartMeta variant={variant} product={product} price={initialPrice} />
        <PromotionsList product={product} />
      </>
    );
  };

  return (
    <div
      key={product.id}
      className={`cart-card-view ${isProductPricing ? 'edit-price' : ''}`}
    >
      {showImage && <ProductImage productImage={imageUrl} />}
      <div className="cart-details-view">
        <div className="cart-details-view-meta">
          <span className="cart-details-view-title font-medium">
            {product?.name}
          </span>
          {(product?.facets?.length > 0 ||
            (product?.segments ?? [])?.length > 0 ||
            product?.categories?.length > 0) && (
            <div className="cart-meta-row">
              {product?.facets?.length > 0 && (
                <ProductFacets
                  facets={product?.facets}
                  isProductPricing={isProductPricing}
                />
              )}
              {product?.facets?.length > 0 &&
                (product?.segments ?? [])?.length > 0 && (
                  <div className="cart-meta-divider" />
                )}
              {(product?.segments ?? [])?.length > 0 && (
                <ProductSegments segments={product.segments ?? []} />
              )}
              {(product?.segments ?? [])?.length > 0 &&
                product?.categories?.length > 0 && (
                  <div className="cart-meta-divider" />
                )}
              {product?.categories?.length > 0 && (
                <CategoryTags categories={product.categories} />
              )}
            </div>
          )}
          {renderOrderFlowContent()}
        </div>
        {isOrderFlow && (
          <CartActions
            variant={variant}
            product={product}
            onAddProductPress={onAddProductPress}
            onReplaceProductPress={onReplaceProductPress}
            onProductRemoveAndUpdate={onProductRemoveAndUpdate}
          />
        )}
      </div>
    </div>
  );
};
