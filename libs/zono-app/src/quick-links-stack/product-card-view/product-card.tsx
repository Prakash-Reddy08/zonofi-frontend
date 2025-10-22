import { useState } from 'react';
import { View } from 'react-native';
import {
  ComOrderDataLine,
  POLineData,
  ProductVariants,
} from '@zonofi/seller-rtk-store';
import { TouchableEvent, Text, AddToCart } from '../../common';
import { colors, globalStyles } from '../../styles';
import { camelCase, isUndefined, startCase } from 'lodash';
import {
  AddToCartVariant,
  OrderEditActionType,
  ProductCardType,
  RemapProductType,
} from '../../types';
import { CategoryTagList } from '../category-tag-list';
import { ProductPriceMarginView } from './product-price-margin-view';
import { ProductImage } from './product-image';
import { AddToOrder } from '../../order-stack';
import { SVGS } from '../../assets';
import { Strings } from '../../locales';
import { useProductCardChecks } from '../../hooks';
import { ActivityIndicator } from 'react-native-paper';
import { ProductPromotionsAndDiscountsSection } from './product-promotions-discounts-section';
import { ProductStatusBadge } from './product-status-badge';
import { ProductQuantityInput } from './product-quantity-input';
import { SegmentTagList } from '../segment-tag-list';
import { ACTUAL_HEIGHT } from '../../constants';

interface ProductCardProps {
  item: ProductVariants;
  type?: ProductCardType;
  onProductCardPress?: (id: number) => void;
  isHideAddToCartOrOrder?: boolean;
  lineData?: POLineData;
  orderLine?: ComOrderDataLine;
  isRemap?: boolean;
  onOpenRemapModal?: (line: POLineData) => void;
  onCloseRemapModal?: () => void;
  remapLine?: POLineData;
  remapType?: RemapProductType;
  onSave?: (
    updatedLine: ComOrderDataLine,
    isPriceUpdated?: boolean,
    type?: OrderEditActionType
  ) => void;
  onDelete?: (item: ComOrderDataLine) => void;
  onAddNewProduct?: (item: ProductVariants) => void;
  onRemapProduct?: (product: ProductVariants) => void;
  onAddDiscount?: (data: POLineData) => void;
  onRemoveDiscount?: (data: POLineData) => void;
  showRemove?: boolean;
  onRemovePress?: (id: number) => void;
  showCheckBox?: boolean;
  checkMode?: 'default' | 'toggle';
  toggleProductIds?: number[];
  isDisabled?: boolean;
  onChangeText?: (item: ProductVariants, text: string) => void;
  quantityValue?: string;
  needToEditCount?: boolean;
  hidePriceView?: boolean;
  hideActiveView?: boolean;
  showRemap?: boolean;
  removeIconFill?: string;
}

export const ProductCard: React.FC<ProductCardProps> = (props) => {
  const {
    item,
    type = ProductCardType.CATALOGUE,
    onProductCardPress,
    isHideAddToCartOrOrder = false,
    lineData,
    orderLine,
    isRemap,
    onOpenRemapModal,
    onCloseRemapModal,
    remapLine,
    remapType,
    onSave,
    onDelete,
    onAddNewProduct,
    onRemapProduct,
    onAddDiscount,
    onRemoveDiscount,
    showRemove,
    onRemovePress,
    showCheckBox = false,
    checkMode = 'default',
    toggleProductIds = [],
    isDisabled = false,
    onChangeText,
    quantityValue = '',
    needToEditCount,
    hidePriceView = false,
    hideActiveView = false,
    showRemap = false,
    removeIconFill = colors['lightTheme'].red70Opacity,
  } = props;

  const {
    showImageViaConfig,
    isAddToCart,
    isAddToOrder,
    isUnMappedProduct,
    isPriceOrDiscountEdit,
    selectedProductIds,
  } = useProductCardChecks({
    item,
    type,
    isHideAddToCartOrOrder,
  });

  const [removeProductId, setRemoveProductsId] = useState<number>();
  const isProductSelected = selectedProductIds?.some(
    (selectedItem) => selectedItem === item.productVariantId
  );
  const isToggeleProductSelected = toggleProductIds?.some(
    (selectedItem) => selectedItem === item.productVariantId
  );

  return (
    <TouchableEvent
      style={[
        globalStyles.p12,
        globalStyles.mB8,
        globalStyles.borderRd2,
        {
          backgroundColor:
            isDisabled && isProductSelected
              ? colors['lightTheme'].lightGray
              : colors['lightTheme'].white,
        },
        globalStyles.flexRow,
      ]}
      onPress={() => onProductCardPress?.(Number(item?.id))}
      disabled={isDisabled && isProductSelected}
    >
      {showCheckBox && (
        <View
          style={[globalStyles.posAbsolute, { top: 12, left: 12, zIndex: 99 }]}
        >
          {(
            checkMode === 'toggle'
              ? isToggeleProductSelected
              : isProductSelected || isToggeleProductSelected
          ) ? (
            <SVGS.SquareSelected />
          ) : (
            <SVGS.SquareUnselected />
          )}
        </View>
      )}

      {showImageViaConfig && item?.assets && (
        <ProductImage imageUrl={item?.assets[0]?.redirectUrl} />
      )}

      <View
        style={[
          globalStyles.flex1,
          showImageViaConfig ? globalStyles.mL12 : globalStyles.mL24,
        ]}
      >
        <View
          style={[
            type === ProductCardType.STOCK
              ? globalStyles.flexRowAlCenterJcSpaceBetn
              : globalStyles.flexRowAlCenter,
          ]}
        >
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              globalStyles.mR10,
              globalStyles.flexShrink1,
              { color: colors['lightTheme'].black },
            ]}
          >{`${startCase(camelCase(item?.name))}`}</Text>

          {showRemap && (
            <TouchableEvent
              onPress={() => {
                onOpenRemapModal?.(lineData as POLineData);
              }}
            >
              <SVGS.Replace />
            </TouchableEvent>
          )}

          {item?.isLocked && <SVGS.LockIcon width={12} height={12} />}

          {type === ProductCardType.STOCK && (
            <ProductQuantityInput
              item={item}
              needToEditCount={Boolean(needToEditCount)}
              quantityValue={quantityValue}
              onChangeText={(item, text) => {
                if (!isUndefined(onChangeText)) {
                  onChangeText(item, text);
                }
              }}
            />
          )}
        </View>

        <View
          style={[
            globalStyles.flexRowAlCenter,
            globalStyles.mT4,
            globalStyles.flexShrink1,
            globalStyles.flexWrap,
            globalStyles.gap6,
          ]}
        >
          {!!item?.segments?.length && <SegmentTagList items={item.segments} />}
          {!!item?.segments?.length && !!item?.categories?.length && (
            <View
              style={[
                globalStyles.width1,
                {
                  height: ACTUAL_HEIGHT * 0.016,
                  backgroundColor: colors['lightTheme'].mistGray,
                },
              ]}
            />
          )}
          {!!item?.categories?.length && (
            <CategoryTagList items={item.categories} />
          )}
        </View>

        {!hidePriceView && <ProductPriceMarginView item={item} />}

        {isUnMappedProduct && (
          <Text
            style={[
              globalStyles.ttHovesDemiBold14,
              globalStyles.mT4,
              { color: colors['lightTheme'].danger },
            ]}
          >
            {Strings.UNMAPPED}
          </Text>
        )}

        <ProductPromotionsAndDiscountsSection
          item={item}
          lineData={lineData}
          type={type}
          isPriceOrDiscountEdit={isPriceOrDiscountEdit}
          onAddDiscount={onAddDiscount}
          onRemoveDiscount={onRemoveDiscount}
        />

        <View
          style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mT5]}
        >
          {!hideActiveView && (
            <ProductStatusBadge enabled={Boolean(item?.enabled)} />
          )}

          <View
            style={[
              globalStyles.flexRowAlCenter,
              hideActiveView && { marginLeft: 'auto' },
            ]}
          >
            {isAddToCart && (
              <AddToCart
                selectedOrder={lineData || item}
                onOpenRemapModal={onOpenRemapModal}
                onCloseRemapModal={onCloseRemapModal}
                variant={
                  lineData ? AddToCartVariant.CART : AddToCartVariant.LIST
                }
                productCardType={type}
                remapLine={remapLine}
                remapType={remapType}
              />
            )}

            {isAddToOrder && (
              <AddToOrder
                data={orderLine as ComOrderDataLine}
                product={item}
                isRemap={isRemap}
                onSave={onSave}
                onDelete={onDelete}
                onAddNewProduct={onAddNewProduct}
                onRemapProduct={onRemapProduct}
              />
            )}

            {showRemove &&
              (item?.id === removeProductId ? (
                <ActivityIndicator
                  size={20}
                  color={colors['lightTheme'].red70Opacity}
                  style={[globalStyles.mH10]}
                />
              ) : (
                <TouchableEvent
                  style={[globalStyles.mH10]}
                  hitSlop={globalStyles.hitSlopStyle}
                  disabled={item?.id === removeProductId}
                  onPress={() => {
                    setRemoveProductsId(Number(item?.productVariantId));
                    onRemovePress?.(Number(item?.productVariantId));
                  }}
                >
                  <SVGS.DeleteM fill={removeIconFill} />
                </TouchableEvent>
              ))}
          </View>
        </View>
      </View>
    </TouchableEvent>
  );
};
