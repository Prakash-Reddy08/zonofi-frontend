import { useEffect, useMemo, useState } from 'react';
import './product-list.scss';
import {
  getProductLineItems,
  ProductCardVariant,
  ProductVariant,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { OrderProductActionType } from '../../constants';
import { TouchableOpacity, View, Text } from '../../common';
import { SVGS } from '../../assets';
import { getActionLabelByVariant } from '../helper';
import { onlyDigits } from '@zonofi/common/functions/validation-rules';

interface OrderActionsProps {
  variant: ProductCardVariant;
  product: ProductVariant;
  onAddProductPress?: (product: ProductVariant) => void;
  onReplaceProductPress?: (product: ProductVariant) => void;
  onProductRemoveAndUpdate?: (
    product: ProductVariant,
    action: OrderProductActionType
  ) => void;
}

export const OrderActions: React.FC<OrderActionsProps> = ({
  variant,
  product,
  product: { productVariantId },
  onAddProductPress,
  onReplaceProductPress,
  onProductRemoveAndUpdate,
}) => {
  const productLineItems = useAppSelector(getProductLineItems);
  const matchedItem = useMemo(
    () =>
      productLineItems.find(
        (item) => item.productVariantId === productVariantId
      ),
    [productLineItems, productVariantId]
  );

  const productMOQ = matchedItem?.productMOQ ?? 0;
  const [quantity, setQuantity] = useState(matchedItem?.quantity ?? 1);

  useEffect(() => {
    setQuantity(matchedItem?.quantity ?? 0);
  }, [matchedItem?.quantity]);

  if (matchedItem) {
    return (
      <View className="product-matched-view">
        <TouchableOpacity
          onPress={() =>
            onProductRemoveAndUpdate?.(product, OrderProductActionType.REMOVE)
          }
          className="product-matched-remove"
        >
          <img src={SVGS.DeleteIcon} alt="" />
        </TouchableOpacity>

        <View className="product-matched-edit-view">
          <TouchableOpacity
            onPress={() => {
              const newQty = quantity - productMOQ;
              if (newQty >= productMOQ) {
                onProductRemoveAndUpdate?.(
                  { ...product, newQty },
                  OrderProductActionType.EDIT
                );
              }
            }}
            className="product-matched-edit-minus"
            disabled={quantity <= productMOQ}
          >
            <img src={SVGS.MinusBlueIcon} alt="" />
          </TouchableOpacity>

          <input
            type="text"
            className="product-matched-edit-input font-semibold"
            value={quantity}
            onChange={(e) =>
              onlyDigits(e.target.value)?.success
                ? setQuantity(Number(e.target.value) || 1)
                : setQuantity((prev) => prev)
            }
            onBlur={() =>
              onProductRemoveAndUpdate?.(
                { ...product, newQty: quantity },
                OrderProductActionType.EDIT
              )
            }
          />

          <TouchableOpacity
            onPress={() => {
              onProductRemoveAndUpdate?.(
                { ...product, newQty: quantity + productMOQ },
                OrderProductActionType.EDIT
              );
            }}
            className="product-matched-edit-plus"
          >
            <img src={SVGS.PlusBlueIcon} alt="" />
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <TouchableOpacity
      onPress={() => {
        variant === ProductCardVariant.ORDER_ADD
          ? onAddProductPress?.(product)
          : onReplaceProductPress?.(product);
      }}
      className={`product-add-card-view ${
        variant === ProductCardVariant.ORDER_REPLACE && 'replace-padding'
      }`}
    >
      <Text className="product-add-card-view-text font-medium">
        {getActionLabelByVariant(variant)}
      </Text>
    </TouchableOpacity>
  );
};
