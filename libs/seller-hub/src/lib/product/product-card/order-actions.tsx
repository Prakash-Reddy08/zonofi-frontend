import { useEffect, useMemo, useState } from 'react';
import {
  AddLineItems,
  getProductLineItems,
  POLine,
  ProductCardVariant,
  ProductVariant,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { OrderProductActionType } from '../../constants';
import { TouchableOpacity } from '../../common';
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
  lineItems?: AddLineItems[];
}

export const OrderActions: React.FC<OrderActionsProps> = ({
  variant,
  product,
  product: { productVariantId },
  onAddProductPress,
  onReplaceProductPress,
  onProductRemoveAndUpdate,
  lineItems,
}) => {
  const lineItemsFromStore = useAppSelector(getProductLineItems);
  const productLineItems = lineItems ?? lineItemsFromStore ?? [];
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
      <div className="product-matched-view">
        <TouchableOpacity
          onPress={() =>
            onProductRemoveAndUpdate?.(product, OrderProductActionType.REMOVE)
          }
          className="product-matched-remove"
        >
          <img src={SVGS.DeleteIcon} alt="" />
        </TouchableOpacity>

        <div className="product-matched-edit-view">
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
        </div>
      </div>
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
      <span
        className={`product-add-card-view-text font-medium ${
          variant === ProductCardVariant.ORDER_REPLACE && 'replace-text'
        }`}
      >
        {getActionLabelByVariant(variant)}
      </span>
    </TouchableOpacity>
  );
};
