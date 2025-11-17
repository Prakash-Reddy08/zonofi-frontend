import React, { useMemo, useCallback } from 'react';
import './cart-card.scss';
import {
  CatalogueView,
  dispatch,
  getCatalogConfig,
  ProductCardVariant,
  ProductVariant,
  removeSelectedProducts,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { ProductImage } from '../../components';
import { CategoryTags } from '../../product/category-tags';
import { OrderProductActionType } from '../../constants';
import { PriceUpdatedProduct, ProductPriceUpdateMap } from '../../types';
import { OrderActions } from '../../product/product-card/order-actions';
import { StockToggle } from '../../product/product-card/stock-toggle';
import { EditPriceFields } from '../../product/product-card/edit-price-fields';
import { ProductMeta } from '../../product/product-card/product-meta';
import { getFormattedAmount } from '@zonofi/common/functions/format-amount';
import { ShareProductCheckbox } from '../../product/product-card/share-product-checkbox';
import { ReactComponent as DeleteIcon } from '@zonofi/svg-icons/delete.svg';
import { PromotionsList } from '../../product/product-card/promotions-list';
import { ProductFacets } from '../../product/product-facets/product-facets';
import { ProductSegments } from '../../product/product-segments/product-segments';

interface CartCardProps {
  variant: ProductCardVariant;
  product: ProductVariant;
  onAddProductPress?: (productVariant: ProductVariant) => void;
  onReplaceProductPress?: (productVariant: ProductVariant) => void;
  onProductRemoveAndUpdate?: (
    productVariant: ProductVariant,
    type?: OrderProductActionType
  ) => void;
  toggleProductAvaiablity?: (val: ProductVariant) => Promise<boolean>;
  updatedProducts?: ProductPriceUpdateMap;
  onUpdatePrice?: (item: PriceUpdatedProduct) => void;
  selectedProducts?: Set<number>;
  onSelectProduct?: (val: number) => void;
}

// Constants for better maintainability
const ORDER_FLOW_VARIANTS = [
  ProductCardVariant.ORDER_ADD,
  ProductCardVariant.ORDER_REPLACE,
  ProductCardVariant.ORDER_MAP,
];

const PRODUCT_LISTING_VARIANTS = [
  ProductCardVariant.STOCK,
  ProductCardVariant.SHARE_PRODUCT,
  ProductCardVariant.VIEW_PRODUCT,
];

export const CartCard: React.FC<CartCardProps> = ({
  variant,
  product,
  onAddProductPress,
  onReplaceProductPress,
  onProductRemoveAndUpdate,
  toggleProductAvaiablity,
  updatedProducts,
  onUpdatePrice,
  selectedProducts,
  onSelectProduct,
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

  const handleDeleteProduct = useCallback(() => {
    dispatch(removeSelectedProducts(product.id));
  }, [product.id]);

  // Simple render functions (keep these as they're short and tightly coupled)
  const renderOrderFlowContent = () => {
    if (!isOrderFlow) return null;

    return (
      <>
        <ProductMeta variant={variant} product={product} price={initialPrice} />
        <PromotionsList product={product} />
      </>
    );
  };

  const renderPriceDisplay = () => {
    if (!isProductListing) return null;

    return (
      <span className="stock-price font-semibold">
        Price:{' '}
        <span className="stock-price-amount">
          {getFormattedAmount(Number(initialPrice))}
        </span>
      </span>
    );
  };

  const renderVariantSpecificContent = () => {
    switch (variant) {
      case ProductCardVariant.EDIT_PRICE:
        return (
          <>
            <div className="cart-edit-price-view--divider" />
            <EditPriceFields
              product={product}
              updatedProducts={updatedProducts}
              onUpdatePrice={onUpdatePrice}
            />
          </>
        );

      case ProductCardVariant.STOCK:
        return (
          <>
            <div className="cart-card-stock--divider" />
            <StockToggle
              product={product}
              toggleProductAvaiablity={toggleProductAvaiablity}
            />
          </>
        );

      case ProductCardVariant.SHARE_PRODUCT:
        return (
          <>
            <div className="cart-card-stock--divider" />
            <ShareProductCheckbox
              product={product}
              selectedProducts={selectedProducts!}
              onSelectProduct={onSelectProduct!}
            />
          </>
        );

      case ProductCardVariant.VIEW_PRODUCT:
        return (
          <div className="cart-card-view-delete" onClick={handleDeleteProduct}>
            <DeleteIcon color="#DD360C" />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div
      key={product.id}
      className={`cart-card-view ${isProductPricing ? 'edit-price' : ''}`}
    >
      {showImage && <ProductImage productImage={imageUrl} />}
      <div className="cart-details-view">
        <div className="cart-details-view-heading">
          <span className="cart-details-view-title font-medium">
            {product?.name}
          </span>
          {isOrderFlow && (
            <OrderActions
              variant={variant}
              product={product}
              onAddProductPress={onAddProductPress}
              onReplaceProductPress={onReplaceProductPress}
              onProductRemoveAndUpdate={onProductRemoveAndUpdate}
            />
          )}
        </div>

        {renderOrderFlowContent()}
        <ProductFacets product={product} isProductPricing={isProductPricing} />
        {renderPriceDisplay()}
        {((product?.segments ?? [])?.length > 0 ||
          product?.categories?.length > 0) && (
          <div className="cart-meta-row">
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
      </div>

      {renderVariantSpecificContent()}
    </div>
  );
};
