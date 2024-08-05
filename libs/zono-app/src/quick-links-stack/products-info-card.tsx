import { StyleSheet, Text, View } from 'react-native';
import { ThreeVerticalSectionsCard } from '../bottom-navigation-stack';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { Strings } from '../constants';
import {
  ComOrderDataLine,
  ProductVariants,
  getCategoriesList,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { AddToCart, NewTag } from '../common';
import { PromotionTag } from '../cart-stack';
import { getFormattedAmount } from '@zonofi/common';
import React from 'react';
import {
  AddToCartVariant,
  OrderEditActionType,
  ProductCardType,
} from '../types';
import _ from 'lodash';
import Divider from '../common/divider';
import { AddToOrder } from '../chat-stack';
import { SVGS } from '../assets';

interface ProductsInfoCardProps {
  item: ProductVariants;
  onPress: (id: number) => void;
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
}
const ProductsInfoCardView: React.FC<ProductsInfoCardProps> = ({
  item,
  onPress,
  index,
  type = ProductCardType.PRODUCT,
  orderLine,
  onSave,
  onDelete,
  onAddNewProduct,
  onRemapProduct,
  isRemap,
  isHideAddToCartOrOrder = false,
}) => {
  const CategoryList = useAppSelector(getCategoriesList);
  const cfaId = item?.cfas ? item?.cfas[0]?.cfaId : '';
  const isActiveForOrder = item?.isActiveForOrderCfaIds
    ? item?.isActiveForOrderCfaIds?.includes(cfaId)
    : true;
  const isCfa = useGetLoggedInUserType() == 'cfa';

  return (
    <ThreeVerticalSectionsCard
      border={true}
      onPress={() => onPress(item?.id)}
      containerStyles={[
        globalStyles.pV12,
        globalStyles.mV6,
        index === 0 && CategoryList?.length === 0 && globalStyles.mT14,
      ]}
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
          <View style={[globalStyles.flexRowAlCenter, globalStyles.gap4]}>
            <Text
              style={[
                globalStyles.ttHovesDemiBold16,
                globalStyles.lineHeight14,
                { color: colors['lightTheme'].primaryTextBlack },
              ]}
            >
              {_.startCase(_.camelCase(item.name))}
            </Text>
            {isCfa && !isActiveForOrder && <SVGS.LockIcon />}
          </View>
        </View>
      }
      secondSection={
        <View
          style={[globalStyles.flexRowAlCenterJcFlexStart, globalStyles.mT4]}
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
        <>
          <Divider style={[globalStyles.divider, globalStyles.mT10]} />
          <View
            style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mT12]}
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
            {!isHideAddToCartOrOrder && type === ProductCardType.PRODUCT && (
              <AddToCart selectedOrder={item} variant={AddToCartVariant.LIST} />
            )}
            {!isHideAddToCartOrOrder && type === ProductCardType.ORDER && (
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
      }
    />
  );
};

export const ProductsInfoCard = React.memo(ProductsInfoCardView);

const styles = StyleSheet.create({
  percentText: {
    fontSize: 8,
  },
});
