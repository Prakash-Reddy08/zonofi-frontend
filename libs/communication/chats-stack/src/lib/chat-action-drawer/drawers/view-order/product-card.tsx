import { ProductVariants, SchemeTypes } from '@zonofi/seller-rtk-store';
import {
  LoadingSpinner,
  ThemeContext,
  colors,
  globalStyles,
} from '@zonofi/shared';
import { isEmpty } from 'lodash';
import React, { useEffect, useMemo, useState } from 'react';
import { OrderDataLine } from './interface';
import Icon from 'react-native-easy-icon';
import { getFormattedAmount } from '@zonofi/common';

interface ProductCardProps {
  product: ProductVariants;
  lines: OrderDataLine[];
  poFileLineId?: string;
  onAddNewProduct: () => void;
  onDelete: () => void;
  onIncrementDecrement: () => void;
  isLoading: boolean;
  onReplace: () => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  lines,
  poFileLineId,
  onAddNewProduct,
  onDelete,
  onIncrementDecrement,
  isLoading,
  onReplace,
}) => {
  const { theme } = React.useContext(ThemeContext);

  const orderline: OrderDataLine = useMemo(
    () =>
      lines
        .filter((x) => !x?.deleted)
        .find((x) => x?.productVariantId === product.id) || {
        deleted: false,
        isEdited: true,
        moq: product.minOrderQty,
        newQty: 0,
        sequence: '0',
        quantity: 0,
        price: product.price / 100,
        newPrice: product.price / 100,
        productVariantId: product.id,
        skuCode: product.sku,
        title: product.name,
        total: 0,
        poFileLineId: poFileLineId,
        discountedPrice: product.price / 100,
        discountedTotal: 0,
        promotionIds: [],
        promotionNames: [],
      },
    [lines, product],
  );

  const [value, setValue] = useState(orderline?.quantity?.toString() || '0');
  const [moqError, setMoqError] = useState(false);

  const productMOQ = useMemo(() => orderline?.moq || 1, [orderline]);

  const promotion = useMemo(() => {
    if (product?.promotions?.length > 0) {
      const item = product?.promotions[0];
      return item?.name;
      // if (item.promotionType === SchemeTypes.BUYXGETY) {
      //   return `Order ${item.minQtyASC} quantity and get ${item.freeQtyASC} free`;
      // } else {
      //   return `Order ${item.minQtyASC} quantity, get ${item.discount}% off`;
      // }
    }
    return '';
  }, [product?.promotions]);

  const onEdit = (newValue: string) => {
    if (Number(newValue) < productMOQ) {
      setMoqError(true);
      setTimeout(() => {
        setMoqError(false);
      }, 2500);
      setValue(Math.ceil(orderline?.newQty)?.toString());
    } else {
      const qty = Math.ceil(Number(newValue) / productMOQ) * productMOQ;
      orderline.newQty = qty;
      orderline.isEdited = true;
      setValue(qty.toString());
    }
  };

  const onIncrement = () => {
    const qty = orderline?.newQty + productMOQ;
    orderline.newQty = qty;
    orderline.isEdited = true;
    setValue(qty.toString());
    onIncrementDecrement();
  };

  const onDecrement = () => {
    const qty = orderline?.newQty - productMOQ;
    if (qty < productMOQ) {
      setMoqError(true);
      setTimeout(() => {
        setMoqError(false);
      }, 2500);
    } else {
      orderline.newQty = qty;
      orderline.isEdited = true;
      setValue(qty.toString());
      onIncrementDecrement();
    }
  };

  useEffect(() => {
    setValue(orderline?.newQty?.toString());
  }, [orderline?.newQty]);

  return (
    <div className="product-search-card">
      <div>
        <div
          className="name comms-font-size-regular"
          style={{ ...theme.fontConfig.regular, color: theme.text.primary }}
        >
          {product.name}
        </div>
        <div
          className="sub-text comms-font-size-small"
          style={{ ...theme.fontConfig.regular, color: colors.gray.primary }}
        >
          {`PTS: ${getFormattedAmount(product?.price / 100)} | MOQ: ${
            product?.minOrderQty
          } | SKU Code: ${product?.sku}`}
        </div>
        {!isEmpty(promotion) && (
          <div
            className="sub-text"
            style={{ ...theme.fontConfig.regular, color: '#5B3EF4' }}
          >
            {promotion}
          </div>
        )}
      </div>
      <div className="add-to-order">
        {Number(value) !== 0 ? (
          <div className="update">
            <div className={`container ${isLoading ? 'loading' : ''}`}>
              <div className="icon" onClick={onDecrement}>
                <Icon type="antdesign" name="minus" color="#34a7e8" size={16} />
              </div>
              <input
                value={value}
                onChange={(e) => setValue(e?.target.value)}
                onBlur={(e) => {
                  const qty = Number(e?.target.value);
                  onEdit(
                    !isNaN(qty)
                      ? qty.toString()
                      : orderline.quantity.toString(),
                  );
                }}
              />
              <div className="icon" onClick={onIncrement}>
                <Icon type="antdesign" name="plus" color="#34a7e8" size={16} />
              </div>
            </div>
            <Icon
              name="trash"
              type="evilicon"
              size={20}
              color="#EA0500"
              onPress={onDelete}
            />
          </div>
        ) : isLoading ? (
          <LoadingSpinner size={'small'} />
        ) : (
          <span
            className="add comms-font-size-small"
            style={{ ...theme.fontConfig.bold, color: theme.secondary }}
            onClick={isEmpty(poFileLineId) ? onAddNewProduct : onReplace}
          >
            {isEmpty(poFileLineId) ? 'Add to Order' : 'Map Product'}
            <Icon
              name="arrow-circle-right"
              type="font-awesome5"
              color={theme.secondary}
              size={14}
              style={{ marginLeft: 4 }}
            />
          </span>
        )}
        {moqError && (
          <div
            className="moq-error comms-font-size-small"
            style={theme.fontConfig.semiBold}
          >
            Qty can’t be below product MOQ
          </div>
        )}
      </div>
    </div>
  );
};
