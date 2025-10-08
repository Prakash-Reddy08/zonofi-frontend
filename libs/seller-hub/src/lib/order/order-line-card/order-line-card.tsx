import React, { useEffect, useMemo, useState } from 'react';
import './order-line-card.scss';
import {
  dispatch,
  ErrorVariants,
  getCatalogConfig,
  getOrderStatus,
  LineDiscount,
  OrderDataLine,
  POLine,
  ProductCardVariant,
  showToast,
  useAppSelector,
} from '@zonofi/zono-money-store';
import {
  CatalogueView,
  OrderDiscountLevel,
  OrderProductUpdateType,
  OrderStatusEnum,
} from '../../constants';
import { SVGS } from '../../assets';
import { View, Text, TouchableOpacity } from '../../common';
import {
  AddDiscount,
  LineDiscountCard,
  PromotionChips,
} from '../order-details';
import { getFormattedAmount } from '@zonofi/common/functions/format-amount';
import { camelCase, startCase } from 'lodash';
import { RupeeInputField } from '../../components';
import { QuantityEditorCard } from '../quantity-editor';
import { i18nService } from '@zonofi/i18n';

interface ProductLineCardProps {
  lineItem: POLine;
  handleUpdate: (updatedLine: POLine, type: OrderProductUpdateType) => void;
  onRemovePress?: (lineItem: POLine) => void;
  onLineDiscountRemove?: (
    lineDiscount: LineDiscount,
    quantity: number,
    productVariantId: number
  ) => void;
  showRemoveLine?: boolean;
  onAddingLineDiscount?: (
    data: OrderDataLine,
    discountType: OrderDiscountLevel
  ) => void;
  onReplacePress?: (lineItem: POLine, type: ProductCardVariant) => void;
}

export const ProductLineCard: React.FC<ProductLineCardProps> = ({
  lineItem,
  handleUpdate,
  onRemovePress,
  onLineDiscountRemove,
  showRemoveLine = true,
  onAddingLineDiscount,
  onReplacePress,
}) => {
  const catalogueConfig = useAppSelector(getCatalogConfig);
  const orderStatus = useAppSelector(getOrderStatus);

  const showImageViaConfig = useMemo(
    () => catalogueConfig === CatalogueView.ListWithImagesView,
    [catalogueConfig]
  );
  const productMOQ = useMemo(() => lineItem?.MOQ || 1, [lineItem]);

  const [editState, setEditState] = useState({ price: false, quantity: false });
  const [inputState, setInputState] = useState({ price: '', quantity: 0 });

  const canEditLine = useMemo(() => {
    return (
      orderStatus === OrderStatusEnum.ADDING_ITEMS ||
      orderStatus === OrderStatusEnum.SUBMITTED_BY_CUSTOMER
    );
  }, [orderStatus]);

  useEffect(() => {
    setInputState({
      price: lineItem?.unitPrice,
      quantity: Number(lineItem?.quantity),
    });
  }, [lineItem?.quantity, lineItem?.unitPrice]);

  const onMinusPresss = () => {
    if (Number(lineItem?.quantity) - productMOQ >= productMOQ) {
      handleUpdate(
        {
          ...lineItem,
          newQnty: Number(lineItem?.quantity) - productMOQ,
        },
        OrderProductUpdateType.QUANTITY
      );
    }
    if (navigator.vibrate) {
      navigator.vibrate(50);
    }
  };

  const onPlusPress = () => {
    handleUpdate(
      {
        ...lineItem,
        newQnty: Number(lineItem?.quantity) + productMOQ,
      },
      OrderProductUpdateType.QUANTITY
    );
    if (navigator.vibrate) {
      navigator.vibrate(50);
    }
  };

  const onInputQuantityUpdate = () => {
    if (inputState.quantity) {
      if (inputState.quantity.toString().length > 3) {
        dispatch(
          showToast({
            message: 'Product quantity should be less than 1000',
            type: ErrorVariants.DANGER,
            canDisplay: true,
            responseStatus: 'Error',
          })
        );
      } else {
        handleUpdate(
          {
            ...lineItem,
            newQnty: inputState.quantity,
          },
          OrderProductUpdateType.QUANTITY
        );
      }
    }
  };

  const onInputPriceUpdate = () => {
    handleUpdate(
      {
        ...lineItem,
        newPrice: Number(inputState.price),
      },
      OrderProductUpdateType.PRICE
    );
  };

  const acceptedOrderInfo = useMemo(
    () => [
      {
        id: 0,
        title: 'Price',
        value: getFormattedAmount(Math.ceil(Number(lineItem?.unitPrice))),
      },
      {
        id: 1,
        title: 'Quantity',
        value: lineItem?.quantity,
      },
      {
        id: 2,
        title: 'Total',
        value: getFormattedAmount(
          (lineItem?.quantity ?? 1) * Number(lineItem?.unitPrice)
        ),
      },
    ],
    [lineItem]
  );

  const price = editState.price
    ? inputState.price
    : i18nService
        .convertToMajorCurrency(
          Number(String(Math.ceil(Number(lineItem?.discountedUnitPrice))))
        )
        .toString();

  return (
    <View key={lineItem.productVariantId}>
      <View className="order-details-product-line-card">
        {showImageViaConfig && (
          <View
            className={
              lineItem.productVariant?.assetUrl
                ? 'order-details-image'
                : 'order-details-image placeholder-background'
            }
          >
            <img
              className={
                lineItem.productVariant?.assetUrl
                  ? 'order-image'
                  : 'order-image placeholder-image'
              }
              src={
                lineItem.productVariant?.assetUrl
                  ? lineItem.productVariant?.assetUrl
                  : SVGS.EmptyProduct
              }
              alt=""
            />
          </View>
        )}

        <View className="order-details-product-info">
          <View>
            <View className="order-details-product-info-header">
              <Text
                className={`order-details-product-info-${
                  lineItem?.productVariantId ? 'title' : 'unmapped-title'
                } font-medium`}
              >
                {lineItem?.productVariantId
                  ? lineItem.productVariant?.translations?.[0]?.name
                  : 'Unmapped'}
              </Text>

              {canEditLine && (
                <TouchableOpacity
                  className="order-details-product-info-replace"
                  onPress={() =>
                    onReplacePress?.(
                      lineItem,
                      lineItem?.productVariantId
                        ? ProductCardVariant.ORDER_REPLACE
                        : ProductCardVariant.ORDER_MAP
                    )
                  }
                >
                  <img src={SVGS.ReplaceIcon} />
                </TouchableOpacity>
              )}
            </View>
            {!lineItem?.productVariantId && (
              <Text className="order-details-product-info-parsed-text font-regular">{`Parsed: ${startCase(
                camelCase(lineItem?.uploadedProductName)
              )}`}</Text>
            )}

            <View className="order-details-promotions">
              {lineItem?.promotionNames?.length > 0 && (
                <PromotionChips promotions={lineItem.promotionNames} />
              )}

              {canEditLine &&
                !lineItem?.lineDiscount?.discount &&
                lineItem?.productVariantId && (
                  <AddDiscount
                    showDot={
                      lineItem?.promotionNames?.filter(
                        (name) => name !== 'Inline Discount'
                      )?.length > 0
                    }
                    onPress={() =>
                      onAddingLineDiscount?.(
                        {
                          productVariantId: lineItem?.productVariantId,
                          price: Number(lineItem?.unitPrice),
                          newQty: inputState.quantity,
                          quantity: Number(lineItem?.quantity),
                          title:
                            lineItem.productVariant?.translations?.[0]?.name,
                        },
                        'item'
                      )
                    }
                  />
                )}
            </View>
            {lineItem?.lineDiscount?.discount && (
              <View className="order-details-discount-card">
                <LineDiscountCard
                  discount={Number(lineItem?.lineDiscount?.discount)}
                  linePrice={Number(lineItem?.linePrice)}
                  discountedLinePrice={Number(lineItem?.discountedLinePrice)}
                  isPercent={lineItem?.lineDiscount?.discountType === 'percent'}
                  {...(canEditLine && {
                    onRemove: () => {
                      onLineDiscountRemove?.(
                        lineItem?.lineDiscount as LineDiscount,
                        Number(lineItem?.quantity),
                        lineItem?.productVariantId
                      );
                    },
                  })}
                />
              </View>
            )}
          </View>

          {!canEditLine ? (
            <View className="order-details-accept-info">
              {acceptedOrderInfo.map((item) => (
                <View key={item.id}>
                  <Text className="order-details-accept-info-title font-medium">
                    {item.title}
                  </Text>
                  <Text className="order-details-accept-info-value font-medium">
                    {item.value}
                  </Text>
                </View>
              ))}
            </View>
          ) : (
            <View className="order-product-botttom-view">
              <RupeeInputField
                value={price}
                onChange={(val) => {
                  setEditState((prev) => ({ ...prev, price: true }));
                  setInputState((prev) => ({ ...prev, price: val }));
                }}
                onInputBlur={() => {
                  onInputPriceUpdate();
                  setEditState((prev) => ({ ...prev, price: false }));
                }}
              />

              <QuantityEditorCard
                quantity={
                  editState.quantity
                    ? inputState.quantity
                    : Number(lineItem?.quantity)
                }
                price={lineItem?.discountedUnitPrice}
                onQuantityChange={(val) => {
                  setEditState((prev) => ({ ...prev, quantity: true }));
                  setInputState((prev) => ({ ...prev, quantity: val }));
                }}
                onInputBlur={() => {
                  onInputQuantityUpdate();
                  setEditState((prev) => ({ ...prev, quantity: false }));
                }}
                onMinusPress={onMinusPresss}
                onPlusPress={onPlusPress}
                onRemovePress={() => onRemovePress?.(lineItem)}
                disable={inputState.quantity <= productMOQ}
                showRemoveLine={
                  lineItem?.productVariantId ? showRemoveLine : false
                }
                hideQuantity={!lineItem?.productVariantId}
              />
            </View>
          )}
        </View>
      </View>
    </View>
  );
};
