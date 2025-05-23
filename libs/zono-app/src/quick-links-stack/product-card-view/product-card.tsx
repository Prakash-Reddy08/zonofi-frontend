import { useState } from 'react';
import { View } from 'react-native';
import {
  ComOrderDataLine,
  POLineData,
  ProductVariants,
} from '@zonofi/seller-rtk-store';
import { TouchableEvent, Text, AddToCart } from '../../common';
import { colors, globalStyles } from '../../styles';
import { camelCase, startCase } from 'lodash';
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
import { Strings } from '../../constants';
import { useProductCardChecks } from '../../hooks';
import { ActivityIndicator } from 'react-native-paper';
import { ProductPromotionsAndDiscountsSection } from './product-promotions-discounts-section';
import { ProductStatusBadge } from './product-status-badge';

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
}

export const ProductCard: React.FC<ProductCardProps> = (props) => {
  const {
    item,
    type = ProductCardType.CATALOGUE,
    onProductCardPress,
    isHideAddToCartOrOrder,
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
  } = props;

  const {
    showImage,
    isAddToCart,
    isAddToOrder,
    isUnMappedProduct,
    isPriceOrDiscountEdit,
  } = useProductCardChecks({
    item,
    type,
    isHideAddToCartOrOrder,
  });
  const [removeProductId, setRemoveProductsId] = useState<number>();

  return (
    <TouchableEvent
      activeOpacity={0.6}
      style={[
        globalStyles.p12,
        globalStyles.mB8,
        { backgroundColor: colors['lightTheme'].white },
        globalStyles.flexRow,
      ]}
      onPress={() => onProductCardPress?.(item?.id)}
    >
      {showImage && <ProductImage imageUrl={item?.assets[0]?.redirectUrl} />}

      <View style={[globalStyles.flex1, globalStyles.pL12]}>
        <View style={[globalStyles.flexRowAlCenter]}>
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              globalStyles.mR10,
              { color: colors['lightTheme'].black },
            ]}
          >{`${startCase(camelCase(item?.name))}`}</Text>

          {lineData?.productVariantId && (
            <TouchableEvent
              onPress={() => {
                onOpenRemapModal?.(lineData);
              }}
            >
              <SVGS.Replace />
            </TouchableEvent>
          )}

          {item?.isLocked && <SVGS.LockIcon width={12} height={12} />}
        </View>

        {!!item?.categories?.length && (
          <View style={[globalStyles.mT4]}>
            <CategoryTagList items={item.categories} isExpandable />
          </View>
        )}

        <ProductPriceMarginView item={item} />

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

        <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
          <ProductStatusBadge enabled={Boolean(item?.enabled)} />

          <View style={[globalStyles.flexRowAlCenter]}>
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
                onSave={() => onSave}
                onDelete={() => onDelete}
                onAddNewProduct={onAddNewProduct}
                onRemapProduct={onRemapProduct}
              />
            )}

            {showRemove &&
              (item?.id === removeProductId ? (
                <ActivityIndicator
                  size={'small'}
                  color={colors['lightTheme'].red70Opacity}
                  style={[globalStyles.mH10]}
                />
              ) : (
                <TouchableEvent
                  activeOpacity={0.7}
                  style={[globalStyles.mH10]}
                  hitSlop={globalStyles.hitSlopStyle}
                  onPress={() => {
                    setRemoveProductsId(Number(item?.productVariantId));
                    onRemovePress?.(Number(item?.productVariantId));
                  }}
                >
                  <SVGS.Delete width={20} height={20} />
                </TouchableEvent>
              ))}
          </View>
        </View>
      </View>
    </TouchableEvent>
  );
};
