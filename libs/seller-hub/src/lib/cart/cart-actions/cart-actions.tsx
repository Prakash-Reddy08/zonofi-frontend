import { useEffect, useMemo, useState } from 'react';
import {
  getCartByCustomer,
  ProductCardVariant,
  ProductVariant,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { OrderProductActionType } from '../../constants';
import { TouchableOpacity } from '../../common';
import { SVGS } from '../../assets';
import { onlyDigits } from '@zonofi/common/functions/validation-rules';
import { getActionLabelByVariant } from '../../product';
import { useParams } from 'react-router-dom';
import { getFormattedAmount } from '@zonofi/common';

interface CartActionsProps {
  variant: ProductCardVariant;
  product: ProductVariant;
  onAddProductPress?: (product: ProductVariant) => void;
  onReplaceProductPress?: (product: ProductVariant) => void;
  onProductRemoveAndUpdate?: (
    product: ProductVariant,
    action: OrderProductActionType
  ) => void;
}

export const CartActions: React.FC<CartActionsProps> = ({
  variant,
  product,
  onAddProductPress,
  onReplaceProductPress,
  onProductRemoveAndUpdate,
}) => {
  const { customerId } = useParams();
  const { productVariantId, minOrderQty } = product;
  const CustomerCartData = useAppSelector((state) =>
    getCartByCustomer(state, customerId || '')
  );

  const productLineItems = CustomerCartData?.lines;
  const matchedItem = useMemo(
    () =>
      productLineItems?.find(
        (item) => item.productVariantId === productVariantId
      ),
    [productLineItems, productVariantId]
  );

  const productMOQ = minOrderQty ?? 0;
  const [quantity, setQuantity] = useState(matchedItem?.quantity ?? 1);

  useEffect(() => {
    setQuantity(matchedItem?.quantity ?? 0);
  }, [matchedItem?.quantity]);

  if (matchedItem) {
    return (
      <div className="cart-matched-view">
        <TouchableOpacity
          onPress={() =>
            onProductRemoveAndUpdate?.(product, OrderProductActionType.REMOVE)
          }
          className="cart-matched-remove"
        >
          <img src={SVGS.DeleteIcon} alt="" />
        </TouchableOpacity>

        <div className="cart-matched-edit-btn">
          <div className="cart-matched-edit-view">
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
              className="cart-matched-edit-minus"
              disabled={quantity <= productMOQ}
            >
              <img src={SVGS.MinusBlueIcon} alt="" />
            </TouchableOpacity>

            <input
              type="text"
              className="cart-matched-edit-input font-semibold"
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
              className="cart-matched-edit-plus"
            >
              <img src={SVGS.PlusBlueIcon} alt="" />
            </TouchableOpacity>
          </div>
          <span className="cart-matched-total-amount font-semibold">
            {getFormattedAmount(
              (Number(matchedItem?.unitPrice) ?? 0) *
                (matchedItem?.quantity ?? 0)
            )}
          </span>
        </div>
      </div>
    );
  }

  return (
    <TouchableOpacity
      onPress={() => {
        variant === ProductCardVariant.ADD_TO_OFFLINE_CART
          ? onAddProductPress?.(product)
          : onReplaceProductPress?.(product);
      }}
      className={`cart-add-card-view ${
        variant === ProductCardVariant.ORDER_REPLACE && 'replace-padding'
      }`}
    >
      <span className="cart-add-card-view-text font-medium">
        {getActionLabelByVariant(variant)}
      </span>
    </TouchableOpacity>
  );
};
