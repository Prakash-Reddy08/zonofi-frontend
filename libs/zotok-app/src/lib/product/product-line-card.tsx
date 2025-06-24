import React, { useEffect, useMemo, useState } from 'react';
import './product-line-card.scss';
import {
  dispatch,
  ErrorVariants,
  getCatalogConfig,
  POLine,
  showToast,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { CatalogueView } from '../constants';
import { SVGS } from '../assets';
import { View, Text } from '../common';
import {
  AddDiscount,
  LineDiscountCard,
  PromotionChips,
  QuantityEditorCard,
  RupeeInputField,
} from '../order';

interface ProductLineCardProps {
  lineItem: POLine;
  onUpdatePrice: (updatedLine: POLine) => void;
  onUpdateQuantity: (updatedLine: POLine) => void;
  onRemovePress?: (lineItem: POLine) => void;
}

export const ProductLineCard: React.FC<ProductLineCardProps> = ({
  lineItem,
  onUpdatePrice,
  onUpdateQuantity,
  onRemovePress,
}) => {
  const catalogueConfig = useAppSelector(getCatalogConfig);

  const showImageViaConfig = useMemo(
    () => catalogueConfig === CatalogueView.ListWithImagesView,
    [catalogueConfig]
  );

  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [isPriceEdit, setIsPriceEdit] = useState<boolean>(false);
  const [inputPrice, setInputPrice] = React.useState<string>('');
  const [inputQuantity, setInputQuantity] = useState<number>(0);

  const productMOQ = useMemo(() => lineItem?.MOQ || 1, [lineItem]);

  useEffect(() => {
    setInputQuantity(lineItem?.quantity);
  }, [lineItem?.quantity]);

  useEffect(() => {
    setInputPrice(lineItem?.unitPrice);
  }, [lineItem?.unitPrice]);

  const onMinusPresss = () => {
    if (lineItem?.quantity - productMOQ >= productMOQ) {
      onUpdateQuantity({
        ...lineItem,
        newQnty: lineItem?.quantity - productMOQ,
      });
    }
  };

  const onPlusPress = () => {
    onUpdateQuantity({
      ...lineItem,
      newQnty: lineItem?.quantity + productMOQ,
    });
  };

  const onInputUpdateQuantity = () => {
    if (inputQuantity) {
      if (inputQuantity.toString().length > 3) {
        dispatch(
          showToast({
            message: 'Product quantity should be less than 1000',
            type: ErrorVariants.DANGER,
            canDisplay: true,
            responseStatus: 'Error',
          })
        );
      } else {
        onUpdateQuantity({
          ...lineItem,
          newQnty: inputQuantity,
        });
      }
    }
  };

  const onPriceChange = (price: string) => {
    setInputPrice(price);
  };

  const onInputPriceUpdate = () => {
    onUpdatePrice({
      ...lineItem,
      newPrice: Number(inputPrice),
    });
  };

  return (
    <View key={lineItem.productVariantId}>
      <View className="order-details-product-line-card">
        {showImageViaConfig && (
          <View className="order-details-image">
            <img
              src={lineItem.productVariant?.assetUrl ?? SVGS.EmptyProduct}
              width={74}
              height={86}
            />
          </View>
        )}

        <View className="order-details-product-info">
          <View>
            <Text className="order-details-product-info-title font-regular">
              {lineItem.productVariant?.translations?.[0]?.name}
            </Text>

            <View className="order-details-promotions">
              {lineItem?.promotionNames.length > 0 && (
                <PromotionChips promotions={lineItem.promotionNames} />
              )}

              {!lineItem?.lineDiscount?.discount && (
                <AddDiscount
                  showDot={
                    lineItem?.promotionNames.filter(
                      (name) => name !== 'Inline Discount'
                    ).length > 0
                  }
                  onPress={() => {}}
                />
              )}

              {lineItem?.lineDiscount?.discount && (
                <LineDiscountCard
                  discount={Number(lineItem?.lineDiscount?.discount)}
                  linePrice={Number(lineItem?.linePrice)}
                  discountedLinePrice={Number(lineItem?.discountedLinePrice)}
                  isPercent={lineItem?.lineDiscount?.discountType === 'percent'}
                  onRemove={() => {}}
                />
              )}
            </View>
          </View>

          <View className="order-product-botttom-view">
            <RupeeInputField
              value={
                isPriceEdit
                  ? inputPrice
                  : String(Number(lineItem?.unitPrice) / 100)
              }
              onChange={(val) => {
                setIsPriceEdit(true);
                onPriceChange?.(val);
              }}
              onInputBlur={() => {
                onInputPriceUpdate();
                setIsPriceEdit(false);
              }}
            />

            <QuantityEditorCard
              quantity={isEdit ? inputQuantity : lineItem?.quantity ?? 1}
              price={lineItem?.unitPrice}
              onQuantityChange={(val) => {
                setIsEdit(true);
                setInputQuantity(val);
              }}
              onInputBlur={() => {
                onInputUpdateQuantity();
                setIsEdit(false);
              }}
              onMinusPress={onMinusPresss}
              onPlusPress={onPlusPress}
              onRemovePress={() => onRemovePress?.(lineItem)}
              disable={inputQuantity <= productMOQ}
            />
          </View>
        </View>
      </View>
    </View>
  );
};
