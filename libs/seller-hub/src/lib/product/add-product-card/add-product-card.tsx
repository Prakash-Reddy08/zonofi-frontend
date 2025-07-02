import React, { useEffect, useMemo, useState } from 'react';
import './add-product-card.scss';
import {
  getProductLineItems,
  Product,
  ProductVariant,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { getFormattedAmount } from '@zonofi/common/functions/format-amount';
import { TouchableOpacity, View, Text } from '../../common';
import { SVGS } from '../../assets';
import { PromotionTag } from '../../components';
import { CategoryTags } from '../category-tags';
import { OrderProductActionType } from '../../constants';

interface AddProductCardProps {
  product: Product;
  onAddProductPress?: (productVariant: ProductVariant) => void;
  onProductRemoveAndUpdate?: (
    productVariant: ProductVariant,
    type?: OrderProductActionType
  ) => void;
  showImage?: boolean;
}

export const AddProductCard: React.FC<AddProductCardProps> = ({
  product,
  onAddProductPress,
  onProductRemoveAndUpdate,
  showImage = true,
}) => {
  const productLineItems = useAppSelector(getProductLineItems);

  const productVariant = useMemo(() => product.productVariants?.[0], [product]);
  const imageUrl = useMemo(
    () => productVariant?.assets?.[0]?.redirectUrl,
    [productVariant]
  );

  const matchedItem = useMemo(() => {
    return productLineItems.find(
      (item) => item.productVariantId === productVariant?.productVariantId
    );
  }, [productLineItems, productVariant?.productVariantId]);

  const productMOQ = useMemo(() => matchedItem?.productMOQ ?? 0, [matchedItem]);

  const [inputState, setInputState] = useState({ quantity: 0 });

  useEffect(() => {
    setInputState({
      quantity: Number(matchedItem?.quantity),
    });
  }, [matchedItem?.quantity]);

  return (
    <View key={product.id} className="product-card-view">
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
          <Text className="product-details-view-title font-medium">
            {productVariant?.name}
          </Text>
          {matchedItem ? (
            <View className="product-matched-view">
              <TouchableOpacity
                onPress={() =>
                  onProductRemoveAndUpdate?.(
                    productVariant,
                    OrderProductActionType.REMOVE
                  )
                }
                className="product-matched-remove"
              >
                <img src={SVGS.DeleteIcon} alt="" />
              </TouchableOpacity>

              <View className="product-matched-edit-view">
                <TouchableOpacity
                  onPress={() => {
                    if (inputState.quantity - productMOQ >= productMOQ) {
                      onProductRemoveAndUpdate?.(
                        {
                          ...productVariant,
                          newQty: inputState?.quantity - productMOQ,
                        },
                        OrderProductActionType.EDIT
                      );
                    }
                  }}
                  className="product-matched-edit-minus"
                  disabled={inputState.quantity <= productMOQ}
                >
                  <img src={SVGS.MinusBlueIcon} alt="" />
                </TouchableOpacity>

                <input
                  type="text"
                  className="product-matched-edit-input font-semibold"
                  value={inputState?.quantity}
                  onChange={(e) => {
                    setInputState({
                      quantity: Number(e.target.value),
                    });
                  }}
                  onBlur={() =>
                    onProductRemoveAndUpdate?.(
                      {
                        ...productVariant,
                        newQty: inputState?.quantity,
                      },
                      OrderProductActionType.EDIT
                    )
                  }
                />

                <TouchableOpacity
                  onPress={() => {
                    onProductRemoveAndUpdate?.(
                      {
                        ...productVariant,
                        newQty: inputState?.quantity + productMOQ,
                      },
                      OrderProductActionType.EDIT
                    );
                  }}
                  className="product-matched-edit-plus"
                >
                  <img src={SVGS.PlusBlueIcon} alt="" />
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <TouchableOpacity
              onPress={() => onAddProductPress?.(productVariant)}
              className="product-add-card-view"
            >
              <Text className="product-add-card-view-text font-medium">
                {'Add'}
              </Text>
            </TouchableOpacity>
          )}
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
