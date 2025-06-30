import React from 'react';
import './add-product-card.scss';
import { Product } from '@zonofi/zono-money-store';
import { getFormattedAmount } from '@zonofi/common/functions/format-amount';
import { TouchableOpacity, View, Text } from '../../common';
import { SVGS } from '../../assets';
import { PromotionTag } from '../../components';
import { CategoryTags } from '../category-tags';

interface AddProductCardProps {
  product: Product;
  onAddPress?: () => void;
}

export const AddProductCard: React.FC<AddProductCardProps> = ({
  product,
  onAddPress,
}) => {
  const { productVariants } = product;
  const productVariant = productVariants?.[0];
  const imageUrl = productVariant?.assets?.[0]?.redirectUrl;

  return (
    <View key={product.id} className="product-card-view">
      <View
        className={`product-image-view ${
          imageUrl ? 'product-image-bg' : 'placeholder-image-bg'
        }`}
      >
        <img
          className={imageUrl ? 'product-image' : 'placeholder-image'}
          src={imageUrl ? imageUrl : SVGS.EmptyProduct}
        />
      </View>

      <View className="product-details-view">
        <View className="product-details-view-heading">
          <Text className="product-details-view-title font-medium">
            {productVariant?.name}
          </Text>
          <TouchableOpacity
            onPress={onAddPress}
            className="product-add-card-view"
          >
            <Text className="product-add-card-view-text font-medium">
              {'Add'}
            </Text>
          </TouchableOpacity>
        </View>

        {!!productVariant?.categories?.length && (
          <CategoryTags categories={productVariant.categories} />
        )}

        <View className="product-price-view">
          <Text className="title title-color font-medium">{'Price:'}</Text>
          <Text className="title price-color font-medium">
            {getFormattedAmount(productVariant?.price / 100)}
          </Text>

          <Text className="dot-view">{'•'}</Text>

          <Text className="title title-color font-medium">{'Margin:'}</Text>
          <Text className="title margin-color font-medium">
            {getFormattedAmount(
              (Number(productVariant?.PTR) - productVariant?.price) / 100
            )}
          </Text>
        </View>

        {!!productVariant?.promotions?.length && (
          <View className="product-promotion-view">
            {productVariant.promotions.map((promotion) => (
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
      </View>
    </View>
  );
};
