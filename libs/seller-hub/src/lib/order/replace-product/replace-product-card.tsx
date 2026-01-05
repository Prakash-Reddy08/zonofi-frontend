import './replace-product-card.scss';
import { useMemo } from 'react';
import { CommonButton, ProductImage } from '@zonofi/seller-hub/components';
import { getFormattedAmount } from '@zonofi/common';
import { PromotionsList } from '@zonofi/seller-hub/product/product-card/promotions-list';
import { ProductVariant } from '@zonofi/zono-money-store';

interface ReplaceProductCardProps {
  product: ProductVariant;
  onReplaceProductPress: (product: ProductVariant) => void;
  isLoading?: boolean;
}

export const ReplaceProductCard: React.FC<ReplaceProductCardProps> = ({
  product,
  onReplaceProductPress,
  isLoading = false,
}) => {
  const imageUrl = useMemo(
    () => product?.assets?.[0]?.redirectUrl,
    [product?.assets]
  );

  return (
    <div className="replace-product-card">
      <ProductImage productImage={imageUrl} size="70" />
      <div className="replace-product-card-details">
        <div className="replace-product-card-info">
          <span className="replace-product-card-info-title font-semibold">
            {product.name}
          </span>
          <PromotionsList product={product} />
        </div>
        <div className="replace-product-card-actions">
          <span className="replace-product-card-actions-price font-regular">
            Price:{' '}
            <span className="replace-product-card-actions-price-value font-semibold">
              {getFormattedAmount(product.price)}
            </span>
          </span>
          <CommonButton
            text="Replace Product"
            onPress={() => {
              onReplaceProductPress(product);
            }}
            loading={isLoading}
            buttonStyle="replace-product-card-actions-btn"
          />
        </div>
      </div>
    </div>
  );
};
