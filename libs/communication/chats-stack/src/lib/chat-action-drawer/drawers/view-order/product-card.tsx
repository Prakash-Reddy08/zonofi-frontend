import { ProductVariants } from '@zonofi/seller-rtk-store';
import {
  SchemeTypes,
  ThemeContext,
  colors,
  getFormattedAmount,
  globalStyles,
} from '@zonofi/shared';
import { isEmpty } from 'lodash';
import React, { useEffect, useMemo, useState } from 'react';
import { OrderDataLine } from './interface';
import Icon from 'react-native-easy-icon';

interface ProductCardProps {
  product: ProductVariants;
  lines: OrderDataLine[];
  poFileLineId?: string;
  setIsReplace?: (val: boolean) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  lines,
  poFileLineId,
  setIsReplace,
}) => {
  const { theme } = React.useContext(ThemeContext);

  const orderline: OrderDataLine = useMemo(
    () =>
      lines
        .filter((x) => !x.deleted)
        .find((x) => x.productVariantId === product.id) || {
        deleted: false,
        isEdited: true,
        moq: product.minOrderQty,
        newQty: 0,
        quantity: 0,
        price: product.price / 100,
        productVariantId: product.id,
        skuCode: product.sku,
        title: product.name,
        total: 0,
        poFileLineId: poFileLineId,

        discountedPrice: product.price / 100,
        discountedTotal: 0,
        promotionIds: [],
      },
    [lines, product]
  );

  const [value, setValue] = useState(orderline?.quantity?.toString() || '0');
  const [moqError, setMoqError] = useState(false);

  const productMOQ = useMemo(() => orderline?.moq || 1, [orderline]);

  const promotion = useMemo(() => {
    if (product?.promotions?.length > 0) {
      const item = product?.promotions[0];
      if (item.promotionType === SchemeTypes.BUYXGETY) {
        return `Order ${item.minQtyASC} quantity and get ${item.freeQtyASC} free`;
      } else {
        return `Order ${item.minQtyASC} quantity, get ${item.discount}% off`;
      }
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
    }
  };

  const onAdd = () => {
    if (!isEmpty(poFileLineId)) {
      const index = lines.findIndex((x) => x.poFileLineId === poFileLineId);
      const line = lines[index];
      line.productVariantId = product.id;
      line.title = product.name;
      line.isEdited = true;
      line.moq = product.minOrderQty;
      line.price = product.price / 100;
      line.quantity = 0;
      line.newQty = product.minOrderQty;
      setIsReplace(true);
    } else {
      orderline.newQty = productMOQ;
      orderline.isEdited = true;
      lines.push(orderline);
    }
    setValue(productMOQ?.toString());
  };

  const onDelete = () => {
    orderline.newQty = 0;
    orderline.isEdited = true;
    orderline.deleted = true;
    setValue('0');
  };

  useEffect(() => {
    setValue(orderline?.newQty?.toString());
  }, [orderline?.newQty]);

  return (
    <div className="product-search-card">
      <div>
        <div
          className="name"
          style={{ ...theme.fontConfig.regular, color: theme.text.primary }}
        >
          {product.name}
        </div>
        <div
          className="sub-text"
          style={{ ...theme.fontConfig.regular, color: colors.gray.primary }}
        >
          {`PTS: ${getFormattedAmount(product?.price)} | MOQ: ${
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
            <div className="container">
              <div className="icon" onClick={onDecrement}>
                <Icon type="antdesign" name="minus" color="#34a7e8" size={16} />
              </div>
              <input
                value={value}
                onChange={(e) => setValue(e?.target.value)}
                onBlur={(e) => {
                  const qty = Number(e?.target.value);
                  onEdit(
                    !isNaN(qty) ? qty.toString() : orderline.quantity.toString()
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
        ) : (
          <span
            className="add"
            style={{ ...theme.fontConfig.bold, color: theme.secondary }}
            onClick={onAdd}
          >
            {isEmpty(poFileLineId) ? 'Add to Order' : 'Map Product'}
            <Icon
              name="arrow-circle-right"
              type="font-awesome5"
              color={theme.secondary}
              size={14}
              style={globalStyles.mL4}
            />
          </span>
        )}
        {moqError && (
          <div className="moq-error" style={theme.fontConfig.semiBold}>
            Qty can’t be below product MOQ
          </div>
        )}
      </div>
    </div>
  );
};
