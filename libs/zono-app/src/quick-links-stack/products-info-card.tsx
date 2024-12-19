import { getFormattedAmount, titleTruncate } from '@zonofi/common';
import {
  ComOrderDataLine,
  ProductVariants,
  getAllSelectedItems,
  getCategoriesList,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { camelCase, cloneDeep, startCase } from 'lodash';
import React, { useMemo } from 'react';
import {
  Image,
  ImageSourcePropType,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import { PNGS, SVGS } from '../assets';
import { ThreeVerticalSectionsCard } from '../bottom-navigation-stack';
import { PromotionTag } from '../cart-stack';
import { AddToCart, NewTag, Text } from '../common';
import { ACTUAL_WIDTH, Strings } from '../constants';
import { AddToOrder } from '../order-stack';
import { colors, globalStyles } from '../styles';
import {
  AddToCartVariant,
  OrderEditActionType,
  ProductCardType,
} from '../types';
import { CategoryTagList } from './category-tag-list';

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
    requiredSecondSection,
  cfaId: currentCfaId,
  isShowImg = true,
}) => {
  const CategoryList = useAppSelector(getCategoriesList);
  const allSelectedItems = useAppSelector(getAllSelectedItems);
  const [qnty, setQnty] = React.useState<number>();

  const sortedAssets = React.useMemo(
    () =>
      cloneDeep(item?.assets)?.sort((a, b) => a?.sequenceNo - b?.sequenceNo),
    [item?.assets]
  );

  const [imgUrl, setImgUrl] = React.useState<ImageSourcePropType>(
    sortedAssets?.[0]?.redirectUrl
      ? {
          uri: sortedAssets?.[0]?.redirectUrl,
        }
      : (PNGS.DefaultProductImg as ImageSourcePropType)
  );
  const isSelected = allSelectedItems.some(
    (selectedItem) => selectedItem.id === item.id?.toString()
  );

  const onImgError = () => {
    // set Default product img
    setImgUrl(PNGS.DefaultProductImg as ImageSourcePropType);
  };

  const isAddToCart = useMemo(
    () =>
      !isHideAddToCartOrOrder &&
      !item?.isLocked &&
      type === ProductCardType.PRODUCT,
    [isHideAddToCartOrOrder, item?.isLocked, type]
  );

  const isAddToOrder = useMemo(
    () =>
      !isHideAddToCartOrOrder &&
      !item?.isLocked &&
      type === ProductCardType.ORDER,
    [isHideAddToCartOrOrder, item?.isLocked, type]
  );

  const onUpdateQntHandler = React.useCallback((qnty: number) => {
    setQnty(qnty);
  }, []);

  const ProductsInfoCardData = () => {
    return (
      <ThreeVerticalSectionsCard
        border={true}
        onPress={() => onProductCardPress?.(item?.id)}
        containerStyles={[
          globalStyles.pV12,
          globalStyles.mV6,
          index === 0 && CategoryList?.length === 0 && globalStyles.mT14,
          globalStyles.flex1,
        ]}
        disabled={screen === 'product' || screen === 'preview'}
        firstSection={
          <View style={[globalStyles.flexColumn, globalStyles.flexWrap]}>
            <View style={[globalStyles.flexRowAlCenter]}>
              {item?.collections?.includes(Strings.NEW.toLowerCase()) && (
                <NewTag containerStyle={styles.newTag} />
              )}
              <Text
                style={[
                  globalStyles.ttHovesMedium16,
                  { color: colors['lightTheme'].primaryTextBlack },
                ]}
              >
                {screen === 'product'
                  ? titleTruncate(startCase(camelCase(item.name)), 40)
                  : startCase(camelCase(item.name))}
              </Text>
              {item?.isLocked && (
                <View style={[globalStyles.mL5]}>
                  <SVGS.LockIcon />
                </View>
              )}
            </View>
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
                  promotionType={item?.promotionType}
                  baseQty={item?.minQtyASC}
                  freeQty={item?.freeQtyASC}
                  discount={Number(item?.discount)}
                  containerStyle={[styles.promotionTag]}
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
            </View>
          </View>
        }
        secondSection={
            requiredSecondSection ? (
              requiredSecondSection
          ) : (
            <View
              style={[
                globalStyles.flexRowAlCenterJcSpaceBetn,
                globalStyles.mT12,
                globalStyles.flexWrap,
                globalStyles.gap8,
              ]}
            >
              {<ProductPrice price={item?.price || 0} />}

              {isAddToCart && (
                <View
                  style={[globalStyles.flexRow, globalStyles.alignItemsCenter]}
                >
                  {/* {!!qnty && (
                    <Text
                      style={[
                        globalStyles.ttHovesMedium12,
                        {
                          color: colors['lightTheme'].primaryTextBlack,
                        },
                      ]}
                    >
                      {getFormattedAmount(qnty * item?.price)}
                    </Text>
                  )} */}
                  <AddToCart
                    selectedOrder={item}
                    variant={AddToCartVariant.LIST}
                    // onUpdateQntHandler={onUpdateQntHandler}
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
      <View style={[globalStyles.flexRow, globalStyles.pL8]}>
        {screen === 'product' && (
          <Icon
            type={'material-community'}
            name={isSelected ? 'checkbox-marked' : 'checkbox-blank-outline'}
            color={
              isSelected
                ? colors['lightTheme'].brandiesBlue
                : colors['lightTheme'].textSecondaryGRey
            }
            size={16}
            style={[isShowImg ? globalStyles.mT12 : globalStyles.mT32]}
          />
        )}
        {isShowImg && (
          <Image
            style={[
              styles.img,
              globalStyles.borderRd4,
              globalStyles.alignSelfCenter,
            ]}
            source={imgUrl}
            onError={onImgError}
          />
        )}
      </View>
      <ProductsInfoCardData />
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
    width: ACTUAL_WIDTH * 0.25,
    height: '80%',
    resizeMode: 'contain',
  },
  promotionTag: {
    paddingHorizontal: 0,
  },
  newTag: {
    marginLeft: 0,
    marginRight: 2,
  },
});
