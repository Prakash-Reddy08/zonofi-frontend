import React, { useEffect, useMemo, useState } from 'react';
import {
  CatalogueView,
  getCatalogConfig,
  getProductLineItems,
  ProductCardVariant,
  ProductVariant,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { getFormattedAmount } from '@zonofi/common/functions/format-amount';
import { TouchableOpacity, View, Text } from '../../common';
import { SVGS } from '../../assets';
import {
  PromotionTag,
  RupeeInputField,
  Switcher,
  TagChip,
} from '../../components';
import { CategoryTags } from '../category-tags';
import { OrderProductActionType } from '../../constants';
import { getActionLabelByVariant } from '../helper';
import { PriceUpdatedProduct, ProductPriceUpdateMap } from '../../types';

export interface ProductCardProps {
  variant: ProductCardVariant;
  product: ProductVariant;
  onAddProductPress?: (productVariant: ProductVariant) => void;
  onReplaceProductPress?: (productVariant: ProductVariant) => void;
  onProductRemoveAndUpdate?: (
    productVariant: ProductVariant,
    type?: OrderProductActionType
  ) => void;
  toggleProductAvaiablity?: (val: ProductVariant) => void;
  updatedProducts?: ProductPriceUpdateMap;
  onUpdatePrice?: (item: PriceUpdatedProduct) => void;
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
}) => {
  const catalogueConfig = useAppSelector(getCatalogConfig);
  const showImage = useMemo(
    () => catalogueConfig === CatalogueView.ListWithImagesView,
    [catalogueConfig]
  );
  const imageUrl = useMemo(() => product?.assets?.[0]?.redirectUrl, [product]);

  // order related
  const productLineItems = useAppSelector(getProductLineItems);
  const matchedItem = useMemo(() => {
    return productLineItems.find(
      (item) => item.productVariantId === product?.productVariantId
    );
  }, [productLineItems, product?.productVariantId]);

  const productMOQ = useMemo(() => matchedItem?.productMOQ ?? 0, [matchedItem]);

  const [inputState, setInputState] = useState({ quantity: 0 });

  useEffect(() => {
    setInputState({
      quantity: Number(matchedItem?.quantity),
    });
  }, [matchedItem?.quantity]);

  // pricing
  const currentProduct = updatedProducts?.[product.id.toString()];
  const initialPrice = (
    (currentProduct ? currentProduct?.price : product?.price) / 100
  ).toString();
  const initialMargin = (
    (currentProduct ? currentProduct?.ptr : Number(product?.PTR)) / 100
  ).toString();

  const [price, setPrice] = useState(initialPrice);
  const [margin, setMargin] = useState(initialMargin);

  const update = () => {
    onUpdatePrice?.({
      pvId: product.id,
      productId: product?.parentProductId || 0,
      price: Number(price) * 100,
      ptr: Number(margin) * 100,
    });
  };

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

      <View className="product-details-view edit-price">
        <View className="product-details-view-heading">
          <Text className="product-details-view-title font-medium">
            {product?.name}
          </Text>
          {(variant === ProductCardVariant.ORDER_ADD ||
            variant === ProductCardVariant.ORDER_REPLACE ||
            variant === ProductCardVariant.ORDER_MAP) &&
            (matchedItem ? (
              <View className="product-matched-view">
                <TouchableOpacity
                  onPress={() =>
                    onProductRemoveAndUpdate?.(
                      product,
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
                            ...product,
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
                          ...product,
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
                          ...product,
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
                onPress={() => {
                  variant === ProductCardVariant.ORDER_ADD
                    ? onAddProductPress?.(product)
                    : onReplaceProductPress?.(product);
                }}
                className="product-add-card-view"
              >
                <Text className="product-add-card-view-text font-medium">
                  {getActionLabelByVariant(variant)}
                </Text>
              </TouchableOpacity>
            ))}
          {variant === ProductCardVariant.STOCK && (
            <div className="product-card-stock">
              <Switcher
                checked={product.stock < 0}
                onChange={() => toggleProductAvaiablity?.(product)}
              />
              <div className="product-card-stock-text font-regular">
                {'Stock'}
              </div>
            </div>
          )}
        </View>

        {!!product?.categories?.length &&
          variant !== ProductCardVariant.EDIT_PRICE && (
            <CategoryTags categories={product.categories} />
          )}

        {variant === ProductCardVariant.EDIT_PRICE ? (
          <View className="product-edit-price-view">
            <View>
              <Text className="edit-title font-medium">{'Price'}</Text>
              <RupeeInputField
                value={price}
                onChange={(text) => setPrice(text)}
                onInputBlur={update}
                inputWidth={100}
                inputHeight={30}
              />
            </View>

            <View>
              <Text className="edit-title font-medium">
                {'Price with Margin'}
              </Text>
              <RupeeInputField
                value={margin}
                onChange={(text) => setMargin(text)}
                onInputBlur={update}
                inputWidth={100}
                inputHeight={30}
                inputColor="#8C3CFF"
              />
            </View>
          </View>
        ) : (
          <>
            <View className="product-price-view">
              <Text className="title title-color font-medium">{'Price:'}</Text>
              <Text className="title price-color font-medium">
                {getFormattedAmount(Number(price))}
              </Text>
              <Text className="dot-view">{'•'}</Text>
              <Text className="title title-color font-medium">{'Margin:'}</Text>
              <Text className="title margin-color font-medium">
                {getFormattedAmount(
                  Number(product?.PTR) - Number(product?.price)
                )}
              </Text>
            </View>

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
      </View>
    </View>
  );
};
