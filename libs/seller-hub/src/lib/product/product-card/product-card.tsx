import React, { useMemo, useCallback } from 'react';
import './product-card.scss';
import {
  CatalogueView,
  dispatch,
  getCatalogConfig,
  ProductCardVariant,
  ProductVariant,
  removeSelectedProducts,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { View, Text } from '../../common';
import { ProductImage } from '../../components';
import { CategoryTags } from '../category-tags';
import { OrderProductActionType } from '../../constants';
import { PriceUpdatedProduct, ProductPriceUpdateMap } from '../../types';
import { OrderActions } from './order-actions';
import { StockToggle } from './stock-toggle';
import { EditPriceFields } from './edit-price-fields';
import { ProductMeta } from './product-meta';
import { getFormattedAmount } from '@zonofi/common/functions/format-amount';
import { ShareProductCheckbox } from './share-product-checkbox';
import { ReactComponent as DeleteIcon } from '@zonofi/svg-icons/delete.svg';
import { PromotionsList } from './promotions-list';
import { ProductFacets } from '../product-facets/product-facets';
import { ProductSegments } from '../product-segments/product-segments';

export interface ProductCardProps {
  variant: ProductCardVariant;
  product: ProductVariant;
  onAddProductPress?: (productVariant: ProductVariant) => void;
  onReplaceProductPress?: (productVariant: ProductVariant) => void;
  onProductRemoveAndUpdate?: (
    productVariant: ProductVariant,
    type?: OrderProductActionType,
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

export const ProductCard: React.FC<ProductCardProps> = ({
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
    [catalogueConfig],
  );

  const imageUrl = useMemo(
    () => product?.assets?.[0]?.redirectUrl,
    [product?.assets],
  );

  const currentProduct = useMemo(
    () => updatedProducts?.[product.id.toString()],
    [updatedProducts, product.id],
  );

  const initialPrice = useMemo(() => {
    const price = currentProduct?.price ?? product?.price ?? 0;
    return (price / 100).toString();
  }, [currentProduct?.price, product?.price]);

  const isOrderFlow = useMemo(
    () => ORDER_FLOW_VARIANTS.includes(variant),
    [variant],
  );

  const isProductListing = useMemo(
    () => PRODUCT_LISTING_VARIANTS.includes(variant),
    [variant],
  );

  const isProductPricing = useMemo(
    () => isProductListing || variant === ProductCardVariant.EDIT_PRICE,
    [isProductListing, variant],
  );

  const handleDeleteProduct = useCallback(() => {
    dispatch(removeSelectedProducts(product.id));
  }, [product.id]);

  // Simple render functions (keep these as they're short and tightly coupled)
  const renderOrderFlowContent = () => {
    if (!isOrderFlow) return null;

    return (
      <>
        <ProductMeta
          variant={variant}
          product={product}
          price={Number(initialPrice)}
        />
        <PromotionsList product={product} />
      </>
    );
  };

  const renderPriceDisplay = () => {
    if (!isProductListing) return null;

    return (
      <Text className="stock-price font-semibold">
        Price:{' '}
        <Text className="stock-price-amount">
          {getFormattedAmount(Number(initialPrice))}
        </Text>
      </Text>
    );
  };

  const renderVariantSpecificContent = () => {
    switch (variant) {
      case ProductCardVariant.EDIT_PRICE:
        return (
          <>
            <View className="product-edit-price-view--divider" />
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
            <View className="product-card-stock--divider" />
            <StockToggle
              product={product}
              toggleProductAvaiablity={toggleProductAvaiablity}
            />
          </>
        );

      case ProductCardVariant.SHARE_PRODUCT:
        return (
          <>
            <View className="product-card-stock--divider" />
            <ShareProductCheckbox
              product={product}
              selectedProducts={selectedProducts!}
              onSelectProduct={onSelectProduct!}
            />
          </>
        );

      case ProductCardVariant.VIEW_PRODUCT:
        return (
          <View
            className="product-card-view-delete"
            onPress={handleDeleteProduct}
          >
            <DeleteIcon color="#DD360C" />
          </View>
        );

      default:
        return null;
    }
  };

  return (
    <View
      key={product.id}
      className={`product-card-view ${isProductPricing ? 'edit-price' : ''}`}
    >
      {showImage && <ProductImage productImage={imageUrl} />}
      <View className="product-details-view">
        <View className="product-details-view-heading">
          <Text className="product-details-view-title font-medium">
            {product?.name}
          </Text>
          {isOrderFlow && (
            <OrderActions
              variant={variant}
              product={product}
              onAddProductPress={onAddProductPress}
              onReplaceProductPress={onReplaceProductPress}
              onProductRemoveAndUpdate={onProductRemoveAndUpdate}
            />
          )}
        </View>

        {renderOrderFlowContent()}
        <ProductFacets product={product} isProductPricing={isProductPricing} />
        {renderPriceDisplay()}
        {((product?.segments ?? [])?.length > 0 ||
          product?.categories?.length > 0) && (
          <View className="product-meta-row">
            {(product?.segments ?? [])?.length > 0 && (
              <ProductSegments segments={product.segments ?? []} />
            )}
            {(product?.segments ?? [])?.length > 0 &&
              product?.categories?.length > 0 && (
                <View className="product-meta-divider" />
              )}
            {product?.categories?.length > 0 && (
              <CategoryTags categories={product.categories} />
            )}
          </View>
        )}
      </View>

      {renderVariantSpecificContent()}
    </View>
  );
};
