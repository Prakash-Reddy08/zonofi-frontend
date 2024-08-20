import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { ThreeVerticalSectionsCard } from '../bottom-navigation-stack';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { Strings } from '../constants';
import {
  ComOrderDataLine,
  ProductVariants,
  getAllSelectedItems,
  getCategoriesList,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { AddToCart, NewTag, Text } from '../common';
import { PromotionTag } from '../cart-stack';
import { getFormattedAmount, titleTruncate } from '@zonofi/common';
import React, { useMemo } from 'react';
import {
  AddToCartVariant,
  OrderEditActionType,
  ProductCardType,
} from '../types';
import { isEmpty, startCase, camelCase } from 'lodash';
import { AddToOrder } from '../chat-stack';
import { SVGS } from '../assets';
import { Divider } from 'react-native-paper';

interface ProductsInfoCardProps {
  item: ProductVariants;
  onProductCardPress?: (id: number) => void;
  index?: number;
  type?: ProductCardType;
  orderLine?: ComOrderDataLine;
  onSave?: (
    updatedLine: ComOrderDataLine,
    isPriceUpdated?: boolean,
    type?: OrderEditActionType
  ) => void;
  onDelete?: (item: ComOrderDataLine) => void;
  onAddNewProduct?: (item: ProductVariants) => void;
  onRemapProduct?: (product: ProductVariants) => void;
  isRemap?: boolean;
  isHideAddToCartOrOrder?: boolean;
  screen?: string;
  onProductItemPress?: (item: ProductVariants) => void;
  requiredThirdSection?: React.ReactNode;
  cfaId?: string;
}
const ProductsInfoCardView: React.FC<ProductsInfoCardProps> = ({
  item,
  onProductCardPress,
  index,
  type = ProductCardType.PRODUCT,
  orderLine,
  onSave,
  onDelete,
  onAddNewProduct,
  onRemapProduct,
  isRemap,
  isHideAddToCartOrOrder = false,
  screen = '',
  onProductItemPress,
  requiredThirdSection,
  cfaId: currentCfaId,
}) => {
  const CategoryList = useAppSelector(getCategoriesList);
  const cfaId = currentCfaId || item?.cfas[0]?.cfaId || '';
  const isActiveForOrder =
    item?.isActiveForOrderCfaIds && !isEmpty(cfaId)
      ? item?.isActiveForOrderCfaIds?.includes(cfaId)
      : true;
  const allSelectedItems = useAppSelector(getAllSelectedItems);
  const isSelected = allSelectedItems.some(
    (selectedItem) => selectedItem.id === item.id
  );

  const isAddToCart = useMemo(
    () =>
      !isHideAddToCartOrOrder &&
      isActiveForOrder &&
      type === ProductCardType.PRODUCT,
    [isActiveForOrder, isHideAddToCartOrOrder, type]
  );

  const isAddToOrder = useMemo(
    () =>
      !isHideAddToCartOrOrder &&
      isActiveForOrder &&
      type === ProductCardType.ORDER,
    [isActiveForOrder, isHideAddToCartOrOrder, type]
  );

  const ProductsInfoCardData = () => {
    return (
      <ThreeVerticalSectionsCard
        border={true}
        onPress={() => onProductCardPress(item?.id)}
        containerStyles={[
          globalStyles.pV12,
          globalStyles.mV6,
          index === 0 && CategoryList?.length === 0 && globalStyles.mT14,
        ]}
        disabled={screen === 'product' || screen === 'preview'}
        firstSection={
          <View style={[globalStyles.flexColumn]}>
            <View style={[globalStyles.flexRowAlCenter, globalStyles.mB3]}>
              <Text
                style={[
                  globalStyles.textSecondaryGreyHmedium14,
                  { fontSize: 12 },
                ]}
              >
                {Strings.SKU_X.replace('X', '')}
                <Text
                  style={[
                    globalStyles.ttHovesMedium12,
                    { color: colors['lightTheme'].textPrimaryGrey },
                  ]}
                >
                  {item?.sku?.toString()}
                </Text>
              </Text>
              {item?.collections?.includes(Strings.NEW.toLowerCase()) && (
                <NewTag
                  containerStyle={globalStyles.mL12}
                  textFontStyle={globalStyles.segoeUIBold8}
                />
              )}
              {item?.promotions?.map((item) => (
                <PromotionTag
                  promotionType={item?.promotionType}
                  baseQty={item?.minQtyASC}
                  freeQty={item?.freeQtyASC}
                  discount={Number(item?.discount)}
                  containerStyle={[globalStyles.mL4]}
                />
              ))}
            </View>
            <View style={[globalStyles.flexRowAlCenter]}>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold16,
                  { color: colors['lightTheme'].primaryTextBlack },
                ]}
              >
                {screen === 'product'
                  ? titleTruncate(startCase(camelCase(item.name)), 40)
                  : startCase(camelCase(item.name))}
              </Text>
              {!isActiveForOrder && (
                <View style={[globalStyles.mL5]}>
                  <SVGS.LockIcon />
                </View>
              )}
            </View>
          </View>
        }
        secondSection={
          <View
            style={[
              globalStyles.flexRowAlCenterJcFlexStart,
              globalStyles.mT5,
              globalStyles.flexWrap,
            ]}
          >
            <View style={[globalStyles.flexRowAlBaselineJcStart]}>
              <Text style={[globalStyles.textSecondaryGreyHmedium14]}>
                {`${Strings.PTR}: `}
              </Text>
              <Text
                style={[
                  globalStyles.ttHovesMedium14,
                  { color: colors['lightTheme'].brandiesBlue },
                ]}
              >
                {`${getFormattedAmount(item?.PTR / 100)}`}
              </Text>
            </View>
            <Icon
              name="dot-single"
              type="entypo"
              color="black"
              style={[globalStyles.mH2]}
            />
            <View style={[globalStyles.flexRowAlBaselineJcStart]}>
              <Text style={[globalStyles.textSecondaryGreyHmedium14]}>
                {Strings.MARGIN}
              </Text>
              <View style={[globalStyles.flexRowAlCenterJcCenter]}>
                <View>
                  <Text
                    style={[
                      globalStyles.ttHovesMedium14,
                      { color: colors['lightTheme'].lightPurple },
                    ]}
                  >
                    {getFormattedAmount((item?.PTR - item?.price) / 100)}
                  </Text>
                </View>
                {screen !== 'product' && (
                  <View style={[globalStyles.mT4]}>
                    <Text
                      style={[
                        globalStyles.ttHovesMedium14,
                        styles.percentText,
                        { color: colors['lightTheme'].lightPurple },
                      ]}
                    >
                      {item?.margin ? `  (${item?.margin})` : ``}
                    </Text>
                  </View>
                )}
              </View>
            </View>
            <Icon
              name="dot-single"
              type="entypo"
              color="black"
              style={[globalStyles.mH2]}
            />
            <View style={[globalStyles.flexRowAlBaselineJcStart]}>
              <Text style={[globalStyles.textSecondaryGreyHmedium14]}>
                {Strings.MOQ}
              </Text>
              <Text
                style={[
                  globalStyles.ttHovesMedium14,
                  { color: colors['lightTheme'].secondaryBlack },
                ]}
              >
                {item.minOrderQty}
              </Text>
            </View>
          </View>
        }
        thirdSection={
          requiredThirdSection ? (
            requiredThirdSection
          ) : (
            <>
              <Divider style={[globalStyles.divider, globalStyles.mT10]} />
              <View
                style={[
                  globalStyles.flexRowAlCenterJcSpaceBetn,
                  globalStyles.mT12,
                  globalStyles.flexWrap,
                  globalStyles.gap8,
                ]}
              >
                <View style={[globalStyles.flexRowAlBaselineJcStart]}>
                  <Text style={[globalStyles.textSecondaryGreyHmedium14]}>
                    {Strings.PTS}
                  </Text>
                  <Text
                    style={[
                      globalStyles.ttHovesDemiBold18,
                      globalStyles.mL4,
                      { color: colors['lightTheme'].textPrimary },
                    ]}
                  >
                    {getFormattedAmount((item.price ?? 0) / 100)}
                  </Text>
                </View>
                {isAddToCart && (
                  <AddToCart
                    selectedOrder={item}
                    variant={AddToCartVariant.LIST}
                  />
                )}
                {isAddToOrder && (
                  <AddToOrder
                    data={orderLine}
                    product={item}
                    isRemap={isRemap}
                    onSave={onSave}
                    onDelete={onDelete}
                    onAddNewProduct={onAddNewProduct}
                    onRemapProduct={onRemapProduct}
                  />
                )}
              </View>
            </>
          )
        }
      />
    );
  };

  return screen === 'product' ? (
    <TouchableOpacity
      onPress={() => onProductItemPress(item)}
      activeOpacity={0.7}
      style={[
        globalStyles.borderRd8,
        globalStyles.mV4,
        globalStyles.flexRow,
        globalStyles.borderWidth2,
        {
          backgroundColor: colors['lightTheme'].secondary,
          borderColor: isSelected
            ? colors['lightTheme'].brandiesBlue
            : colors['lightTheme'].secondary,
        },
      ]}
    >
      <Icon
        type={'material-community'}
        name={isSelected ? 'checkbox-marked' : 'checkbox-blank-outline'}
        color={
          isSelected
            ? colors['lightTheme'].brandiesBlue
            : colors['lightTheme'].textSecondaryGRey
        }
        size={16}
        style={[globalStyles.mT32, globalStyles.pL8]}
      />
      <ProductsInfoCardData />
    </TouchableOpacity>
  ) : (
    <ProductsInfoCardData />
  );
};

export const ProductsInfoCard = React.memo(ProductsInfoCardView);

const styles = StyleSheet.create({
  percentText: {
    fontSize: 8,
  },
});
