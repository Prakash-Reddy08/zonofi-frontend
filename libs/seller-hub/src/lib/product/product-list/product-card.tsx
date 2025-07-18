import React, { useMemo, useState } from 'react';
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
import { SVGS } from '../../assets';
import { PromotionTag } from '../../components';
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

export interface ProductCardProps {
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

  const showImage = useMemo(
    () => catalogueConfig === CatalogueView.ListWithImagesView,
    [catalogueConfig]
  );
  const imageUrl = useMemo(() => product?.assets?.[0]?.redirectUrl, [product]);

  // pricing
  const currentProduct = updatedProducts?.[product.id.toString()];
  const initialPrice = (
    (currentProduct ? currentProduct?.price : product?.price) / 100
  ).toString();

  return (
    <View
      key={product.id}
      className={`product-card-view ${
        (variant === ProductCardVariant.EDIT_PRICE ||
          variant === ProductCardVariant.STOCK ||
          variant === ProductCardVariant.SHARE_PRODUCT ||
          variant === ProductCardVariant.VIEW_PRODUCT) &&
        'edit-price'
      }`}
    >
      {showImage && (
        <View
          className={`product-image-view ${
            imageUrl ? 'product-image-bg' : 'placeholder-image-bg'
          }`}
        >
          <img
            className={imageUrl ? 'product-image' : 'placeholder-image'}
            src={imageUrl ? imageUrl : SVGS.EmptyProduct}
            alt=""
          />
        </View>
      )}

      <View className="product-details-view">
        <View className="product-details-view-heading">
          <Text className={`product-details-view-title  font-medium`}>
            {product?.name}
          </Text>
          {(variant === ProductCardVariant.ORDER_ADD ||
            variant === ProductCardVariant.ORDER_REPLACE ||
            variant === ProductCardVariant.ORDER_MAP) && (
            <OrderActions
              variant={variant}
              product={product}
              onAddProductPress={onAddProductPress}
              onReplaceProductPress={onReplaceProductPress}
              onProductRemoveAndUpdate={onProductRemoveAndUpdate}
            />
          )}
        </View>

        {(variant === ProductCardVariant.ORDER_ADD ||
          variant === ProductCardVariant.ORDER_REPLACE ||
          variant === ProductCardVariant.ORDER_MAP) && (
          <>
            {!!product?.categories?.length && (
              <CategoryTags categories={product.categories} />
            )}
            <ProductMeta
              variant={variant}
              product={product}
              price={Number(initialPrice)}
            />
            {!!product?.promotions?.length && (
              <View className="product-promotion-view">
                {product.promotions.map((promotion) => (
                  <PromotionTag
                    key={`${product.id}-${promotion.promotionType}`}
                    promotionType={promotion.promotionType}
                    promotion={promotion?.promotion}
                    minQtyASC={promotion?.minQtyASC}
                    freeQtyASC={promotion?.freeQtyASC}
                  />
                ))}
              </View>
            )}
          </>
        )}
        {(variant === ProductCardVariant.STOCK ||
          variant === ProductCardVariant.SHARE_PRODUCT ||
          variant === ProductCardVariant.VIEW_PRODUCT) && (
          <div className="stock-price font-semibold">
            Price:{' '}
            <div className="stock-price-amount">
              {getFormattedAmount(Number(initialPrice))}
            </div>
          </div>
        )}
      </View>
      {variant === ProductCardVariant.EDIT_PRICE && (
        <>
          <View className="product-edit-price-view--divider" />
          <EditPriceFields
            product={product}
            updatedProducts={updatedProducts}
            onUpdatePrice={onUpdatePrice}
          />
        </>
      )}
      {variant === ProductCardVariant.STOCK && (
        <>
          <View className="product-card-stock--divider" />
          <StockToggle
            product={product}
            toggleProductAvaiablity={toggleProductAvaiablity}
          />
        </>
      )}
      {variant === ProductCardVariant.SHARE_PRODUCT && (
        <>
          <View className="product-card-stock--divider" />
          <ShareProductCheckbox
            product={product}
            selectedProducts={selectedProducts!}
            onSelectProduct={onSelectProduct!}
          />
        </>
      )}
      {variant === ProductCardVariant.VIEW_PRODUCT && (
        <View
          className="product-card-view-delete"
          onPress={() => {
            dispatch(removeSelectedProducts(product.id));
          }}
        >
          <DeleteIcon color="#DD360C" />
        </View>
      )}
    </View>
  );
};
