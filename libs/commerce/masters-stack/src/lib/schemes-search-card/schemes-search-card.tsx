import React, { useEffect, useState } from 'react';
import { AddToCart, SearchCard } from '@zonofi/seller-design-system';
import {
  KeyboardItemMetaData,
  SchemeTypes,
  Tag,
  ThemeContext,
} from '@zonofi/shared';
import { useContext } from 'react';
import { View, Text, Image } from 'react-native';
import {
  getPrincipalWorkspaceDetails,
  Scheme,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import Parser from 'html-react-parser';
import { getToolTipMap } from '../scheme-list/scheme-list';
import { SVGS } from '@zonofi/commerce-design-system';

/* eslint-disable-next-line */
export interface SchemesSearchCardProps {
  name?: string;
  productTitle?: string;
  pts: number;
  item?: Scheme;
  minQty?: string;
  maxQty?: string;
  enableDivider?: boolean;
  keyboardItemMetaData?: KeyboardItemMetaData;
}

export const SchemesSearchCard: React.FC<SchemesSearchCardProps> = ({
  name,
  productTitle,
  pts,
  minQty,
  maxQty,
  enableDivider,
  item,
  keyboardItemMetaData,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const cartIcon = selectedPrincipal?.type !== 'S' && !selectedPrincipal.isCfa;
  const isBuyXGetY = item?.promotionType === SchemeTypes.BUYXGETY;
  const value = item ? getToolTipMap(item) : undefined;

  const [keyboardIsActive, setKeyboardIsActive] = useState(
    keyboardItemMetaData?.keyboardIsActive
  );

  const getStatusTag = () => {
    if (value) {
      return (
        <Tag
          style={{
            backgroundColor: value.bgColor,
            text: value.color,
            borderColor: value.bgColor,
            borderRadius: 3,
          }}
          label={value.text}
          iconLeft={
            <Image
              source={{ uri: value.image }}
              style={{ height: 16, width: 16 }}
            />
          }
        />
      );
    }
    return null;
  };

  const getTypeTag = () => {
    return (
      <Tag
        variant="small"
        style={{
          backgroundColor: 'transparent',
          borderColor: theme.disabledButton.background,
          borderRadius: 3,
          text: theme.text.primary,
        }}
        label={isBuyXGetY ? 'Free Product' : 'Offer'}
        iconLeft={
          <Image
            source={{
              uri: isBuyXGetY ? SVGS.Free : SVGS.offer,
            }}
            style={{ height: 12, width: 12 }}
          />
        }
      />
    );
  };

  useEffect(() => {
    setKeyboardIsActive(keyboardItemMetaData?.keyboardIsActive);
  }, [keyboardItemMetaData?.keyboardIsActive]);

  return (
    <SearchCard
      isKeyboardActive={keyboardIsActive}
      left={
        <View>
          <Text
            style={{
              fontSize: 16,
              paddingBottom: 8,
              color: theme.text.primary,
              ...theme.fontConfig.regular,
            }}
          >
            {Parser(productTitle ?? '')}
          </Text>
          <View>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              {getTypeTag()}
              {getStatusTag()}
            </View>
            <Text
              style={{
                fontSize: 12,
                fontFamily: theme.fontConfig.regular.fontFamily,
                color: theme.text.primary,
              }}
            >
              {Parser(
                `Date: ${value?.title} | Scheme Code: ${item?.id} | PTS: ₹${(
                  pts / 100 ?? 0
                ).toFixed(
                  2
                )} | Minimum Qty: ${minQty} | Maximum Qty: ${maxQty} | ${
                  isBuyXGetY
                    ? `Free Qty: ${item?.qtyY}`
                    : `Discount: upto ${item?.discountPercentageUpto}%`
                }`
              )}
            </Text>
          </View>
        </View>
      }
      right={
        cartIcon ? (
          <AddToCart
            selectedOrder={{
              id: Number(
                JSON.parse(
                  isBuyXGetY
                    ? item?.variantIdsX ?? '[0]'
                    : item?.productVariantIds ?? '[0]'
                )[0]
              ),
              baseUom: item?.baseUom ? item?.baseUom : '-',
              minOrderQty: isBuyXGetY
                ? Number(item?.qtyXFrom)
                : item?.minimumQty ?? 1,
              maxOrderQty: isBuyXGetY
                ? Number(item?.qtyXTo)
                : item?.maximumQty ?? 100,
            }}
            keyboardItemMetaData={keyboardItemMetaData}
          />
        ) : undefined
      }
      enableDivider={enableDivider}
    />
  );
};

export default SchemesSearchCard;
