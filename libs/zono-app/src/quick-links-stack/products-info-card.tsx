import React, { useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  ImageSourcePropType,
  ImageStyle,
  StyleSheet,
  TextInput as RNTextInput,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { getFormattedAmount } from '@zonofi/common';
import {
  ComOrderDataLine,
  POLineData,
  ProductVariants,
  getSelectedIds,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { camelCase, cloneDeep, isUndefined, startCase } from 'lodash';
import Icon from 'react-native-easy-icon';
import { PNGS, SVGS } from '../assets';
import { ThreeVerticalSectionsCard } from '../bottom-navigation-stack';
import { PromotionTag } from '../cart-stack';
import { AddToCart, NewTag, Text, TextInput } from '../common';
import { ACTUAL_WIDTH, Strings } from '../constants';
import { AddToOrder, LineDiscountDetails } from '../order-stack';
import { colors, globalStyles } from '../styles';
import {
  AddToCartVariant,
  InputKeyboardType,
  OrderEditActionType,
  ProductCardType,
  RemapProductType,
} from '../types';
import { CategoryTagList } from './category-tag-list';
import { useGetIsUserPermitted } from '../hooks';

const IMAGE_WIDTH = 84,
  IMAGE_HEIGHT = 96;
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
  onProductItemPress?: (item: number) => void;
  requiredSecondSection?: React.ReactNode;
  cfaId?: string;
  isShowImg?: boolean;
  lineData?: POLineData;
  onAddDiscount?: (data: POLineData) => void;
  onRemoveDiscount?: (data: POLineData) => void;
  showPriceText?: boolean;
  needBorder?: boolean;
  isDisabled?: boolean;
  localSelectedIds?: number[];
  showRemove?: boolean;
  onRemovePress?: (id: number) => void;
  removeLoader?: boolean;
  checkMode?: string;
  productImageStyle?: ImageStyle;
  mainCardStyle?: ViewStyle;
  needEditCount?: boolean;
  onChangeText?: (item: ProductVariants, text: string) => void;
  quantityValue?: string;
  onCloseRemapModal?: () => void;
  onOpenRemapModal?: (line: POLineData) => void;
  remapType?: RemapProductType;
  remapLine?: POLineData;
}
const ProductsInfoCardView: React.FC<ProductsInfoCardProps> = ({
  item,
  onProductCardPress,
  index,
  type = ProductCardType.CATALOGUE,
  orderLine,
  onSave,
  onDelete,
  onAddNewProduct,
  onRemapProduct,
  isRemap,
  isHideAddToCartOrOrder = false,
  screen = '',
  onProductItemPress,
  requiredSecondSection,
  cfaId: currentCfaId,
  isShowImg = true,
  lineData,
  onAddDiscount,
  onRemoveDiscount,
  showPriceText = false,
  needBorder = false,
  isDisabled = false,
  localSelectedIds = [],
  showRemove,
  onRemovePress,
  removeLoader = false,
  checkMode = '',
  productImageStyle,
  mainCardStyle,
  needEditCount = false,
  quantityValue = '',
  onChangeText,
  onOpenRemapModal,
  onCloseRemapModal,
  remapType,
  remapLine,
}) => {
  const textInputRef = useRef<RNTextInput>(null);

  const selectedIds = useAppSelector(getSelectedIds);
  const isUserPermittedToEditPrice = useGetIsUserPermitted([
    'sales_order_price_edit',
  ]);
  const isDistributor = useGetLoggedInUserType() === 'distributor';
  const sortedAssets = React.useMemo(
    () =>
      cloneDeep(item?.assets)?.sort((a, b) => a?.sequenceNo - b?.sequenceNo),
    [item?.assets]
  );
  const [removeProductId, setRemoveProductsId] = useState<number>();

  const [imgUrl, setImgUrl] = React.useState<ImageSourcePropType>(
    sortedAssets?.[0]?.redirectUrl
      ? {
          uri: sortedAssets?.[0]?.redirectUrl,
        }
      : (PNGS.DefaultProductImg as ImageSourcePropType)
  );

  const isSelected = selectedIds?.some(
    (selectedItem) => selectedItem === item.productVariantId
  );
  const isLocalSelected = localSelectedIds?.some(
    (selectedItem) => selectedItem === item.productVariantId
  );

  const onImgError = () => {
    // set Default product img
    setImgUrl(PNGS.DefaultProductImg as ImageSourcePropType);
  };

  const isAddToCart = useMemo(
    () =>
      !isHideAddToCartOrOrder &&
      !item?.isLocked &&
      type !== ProductCardType.ORDER,
    [isHideAddToCartOrOrder, item?.isLocked, type]
  );

  const isAddToOrder = useMemo(
    () =>
      !isHideAddToCartOrOrder &&
      !item?.isLocked &&
      type === ProductCardType.ORDER,
    [isHideAddToCartOrOrder, item?.isLocked, type]
  );

  const isPriceOrDiscountEdit = React.useMemo(
    () =>
      !isDistributor &&
      isUserPermittedToEditPrice &&
      Boolean(item?.productVariantId) &&
      type === ProductCardType.CART,
    [isDistributor, isUserPermittedToEditPrice, item?.productVariantId, type]
  );

  const isUnMappedProduct = React.useMemo(
    () => !item?.productVariantId,
    [item?.productVariantId]
  );

  const ProductsInfoCardData = () => {
    return (
      <ThreeVerticalSectionsCard
        border={true}
        onPress={() => onProductCardPress?.(item?.id)}
        containerStyles={[
          globalStyles.pV12,
          globalStyles.mV6,
          index === 0 && globalStyles.mT14,
          globalStyles.flex1,
          mainCardStyle,
        ]}
        needBackgroundConatiner={false}
        disabled={screen === 'product' || screen === 'preview'}
        firstSection={
          <View style={[globalStyles.flexColumn, globalStyles.flexWrap]}>
            <View style={[globalStyles.flexRowAlCenter]}>
              {item?.collections?.includes(Strings.NEW.toLowerCase()) && (
                <NewTag containerStyle={styles.newTag} />
              )}
              <View
                style={[
                  globalStyles.flexRowAlCenter,
                  globalStyles.flexWrap,
                  globalStyles.gap4,
                ]}
              >
                <Text
                  style={[
                    globalStyles.ttHovesMedium16,
                    globalStyles.mB4,
                    {
                      color: colors['lightTheme'].primaryTextBlack,
                      maxWidth: ACTUAL_WIDTH * 0.6,
                    },
                  ]}
                  numberOfLines={1}
                >
                  {startCase(camelCase(item?.name))}
                </Text>

                {lineData?.productVariantId && (
                  <TouchableOpacity
                    style={globalStyles.mT4}
                    onPress={() => {
                      onOpenRemapModal?.(lineData);
                    }}
                  >
                    <SVGS.Replace />
                  </TouchableOpacity>
                )}
              </View>
              {item?.isLocked && (
                <View style={[globalStyles.mL5]}>
                  <SVGS.LockIcon />
                </View>
              )}
            </View>

            {isUnMappedProduct && (
              <Text
                style={[
                  globalStyles.ttHovesMedium14,
                  {
                    color: colors['lightTheme'].danger,
                  },
                ]}
              >
                {Strings.UNMAPPED}
              </Text>
            )}
            {!!item?.categories?.length && (
              <CategoryTagList items={item.categories} isExpandable />
            )}
            <View
              style={[
                globalStyles.flexRowAlCenter,
                globalStyles.gap4,
                globalStyles.flexWrap,
              ]}
            >
              {item?.promotions?.slice(0, 2)?.map((item) => (
                <PromotionTag
                  productType={type}
                  promotionType={item?.promotionType}
                  promotionName={item?.name}
                  baseQty={item?.minQtyASC}
                  freeQty={item?.freeQtyASC}
                  discount={Number(item?.discount)}
                  containerStyle={[
                    type === ProductCardType.CATALOGUE && styles.promotionTag,
                  ]}
                />
              ))}
              {item?.promotions && item?.promotions?.length > 2 && (
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold12,
                    { color: colors['lightTheme'].secondaryBlack },
                  ]}
                >{`+${Number(item?.promotions?.length) - 2}`}</Text>
              )}
              {!!item?.promotions?.length &&
                isPriceOrDiscountEdit &&
                !lineData?.lineDiscount?.discount && (
                  <Text
                    style={[
                      globalStyles.ttHovesMedium12,
                      {
                        color: colors['lightTheme'].primaryTextBlack,
                      },
                    ]}
                  >
                    {Strings.DOT_SEPERATOR_M}
                  </Text>
                )}
              {isPriceOrDiscountEdit && !lineData?.lineDiscount?.discount && (
                <TouchableOpacity
                  onPress={() => {
                    lineData && onAddDiscount?.(lineData);
                  }}
                >
                  <Text
                    style={[
                      globalStyles.ttHovesMedium12,
                      {
                        color: colors['lightTheme'].brandiesBlue,
                      },
                    ]}
                  >
                    {Strings.PLUS_DISCOUNT}
                  </Text>
                </TouchableOpacity>
              )}
            </View>
            {!!lineData?.lineDiscount?.discount && (
              <LineDiscountDetails
                discount={lineData?.lineDiscount}
                price={lineData?.unitPrice}
                qnty={lineData?.quantity}
                isEdit={isPriceOrDiscountEdit}
                onRemoveDiscount={() => {
                  onRemoveDiscount?.(lineData);
                }}
              />
            )}
          </View>
        }
        secondSection={
          requiredSecondSection ? (
            requiredSecondSection
          ) : (
            <View
              style={[
                globalStyles.flex1,
                globalStyles.flexRowAlCenterJcSpaceBetn,
                globalStyles.mT12,
                globalStyles.gap8,
              ]}
            >
              <View>
                {showPriceText && (
                  <Text
                    style={[
                      globalStyles.ttHovesMedium12,
                      { color: colors['lightTheme'].textSecondary },
                    ]}
                  >
                    {Strings.PRICE}
                  </Text>
                )}
                <ProductPrice price={item?.price || 0} />
              </View>
              {isAddToCart && (
                <View
                  style={[globalStyles.flexRow, globalStyles.alignItemsCenter]}
                >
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
                </View>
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
              {showRemove &&
                (removeLoader && item?.id === removeProductId ? (
                  <ActivityIndicator
                    size={'small'}
                    color={colors['lightTheme'].red70Opacity}
                    style={[globalStyles.mR10]}
                  />
                ) : (
                  <TouchableOpacity
                    activeOpacity={0.7}
                    style={[globalStyles.mR10]}
                    hitSlop={globalStyles.hitSlopStyle}
                    onPress={() => {
                      setRemoveProductsId(Number(item?.productVariantId));
                      onRemovePress?.(Number(item?.productVariantId));
                    }}
                  >
                    <SVGS.Delete width={20} height={20} />
                  </TouchableOpacity>
                ))}
            </View>
          )
        }
      />
    );
  };

  return (
    <TouchableOpacity
      onPress={() => {
        if (screen) onProductItemPress?.(item?.id);
        else onProductCardPress?.(item?.id);
      }}
      activeOpacity={0.7}
      style={[
        globalStyles.flex1,
        globalStyles.borderRd8,
        globalStyles.mV4,
        needEditCount
          ? globalStyles.flexRowAlCenterJcSpaceBetn
          : globalStyles.flexRow,
        needBorder && globalStyles.borderWidth2,
        {
          backgroundColor:
            isDisabled && isSelected
              ? colors['lightTheme'].lightGray
              : colors['lightTheme'].white,
          borderColor:
            needBorder && isSelected
              ? colors['lightTheme'].brandiesBlue
              : colors['lightTheme'].secondary,
        },
      ]}
      disabled={isDisabled && isSelected}
    >
      <View style={[globalStyles.pL12, globalStyles.pV12]}>
        {screen === 'product' && (
          <View
            style={[
              globalStyles.posAbsolute,
              { top: 10, left: 10, zIndex: 999 },
            ]}
          >
            <Icon
              type={'material-community'}
              name={
                checkMode === 'both'
                  ? isSelected && isLocalSelected
                    ? 'checkbox-marked'
                    : 'checkbox-blank-outline'
                  : isSelected || isLocalSelected
                  ? 'checkbox-marked'
                  : 'checkbox-blank-outline'
              }
              color={
                isDisabled && isSelected
                  ? colors['lightTheme'].dimGray
                  : checkMode === 'both'
                  ? isSelected && isLocalSelected
                    ? colors['lightTheme'].brandiesBlue
                    : colors['lightTheme'].ashGray
                  : isSelected || isLocalSelected
                  ? colors['lightTheme'].brandiesBlue
                  : colors['lightTheme'].ashGray
              }
              size={20}
            />
          </View>
        )}
        {isShowImg && (
          <Image
            style={[
              styles.img,
              productImageStyle,
              globalStyles.borderRd6,
              globalStyles.alignSelfCenter,
            ]}
            source={imgUrl}
            onError={onImgError}
          />
        )}
      </View>
      <ProductsInfoCardData />

      {type === ProductCardType.STOCK && (
        <View style={[globalStyles.pR12, globalStyles.justifyContentCenter]}>
          {needEditCount ? (
            <TextInput
              ref={textInputRef}
              style={[
                globalStyles.borderWidth1,
                globalStyles.borderRd6,
                globalStyles.pV0,
                globalStyles.pH10,
                globalStyles.ttHovesMedium16,
                {
                  height: 42,
                  width: 90,
                  borderColor: colors['lightTheme'].dimGray,
                  color: colors['lightTheme'].black,
                  // textAlign: 'center',
                  // textAlignVertical:'center'
                },
              ]}
              onChangeText={(text) => {
                if (!isUndefined(onChangeText)) {
                  onChangeText(item, text);
                }
              }}
              value={quantityValue}
              placeholder="QTY"
              placeholderTextColor={colors['lightTheme'].mistGray}
              keyboardType={InputKeyboardType.PHONE}
            />
          ) : (
            <Text
              style={[
                globalStyles.ttHovesMedium16,
                {
                  color: colors['lightTheme'].black,
                },
              ]}
            >{`Qty: ${quantityValue}`}</Text>
          )}
        </View>
      )}
    </TouchableOpacity>
  );
};

interface ProductPriceProps {
  price: number;
}
const ProductPrice: React.FC<ProductPriceProps> = ({ price }) => (
  <View style={[globalStyles.flexRowAlBaselineJcStart]}>
    <Text
      style={[
        globalStyles.ttHovesDemiBold16,
        globalStyles.mL4,
        { color: colors['lightTheme'].textPrimary },
      ]}
    >
      {getFormattedAmount(price / 100)}
    </Text>
  </View>
);

export const ProductsInfoCard = React.memo(ProductsInfoCardView);

const styles = StyleSheet.create({
  percentText: {
    fontSize: 8,
  },
  img: {
    ...globalStyles.borderRd6,
    ...globalStyles.borderWidth1,
    width: IMAGE_WIDTH,
    height: IMAGE_HEIGHT,
    resizeMode: 'contain',
    borderColor: colors['lightTheme'].snowColor,
    ...globalStyles.alignSelfFlexStart,
  },
  promotionTag: {
    paddingHorizontal: 0,
  },
  newTag: {
    marginLeft: 0,
    marginRight: 2,
  },
});
