import React from 'react';
import { View, Text, TouchableOpacity, TextInput } from 'react-native';
import { colors, globalStyles } from '../styles';
import { RecommendedProducts } from '@zonofi/seller-rtk-store';
import { PromotionTag } from './promotion-tag';
import Icon from 'react-native-easy-icon';
import { getFormattedAmount, titleTruncate } from '../helpers';
import { DetailsItem } from '../common';
import { ACTUAL_WIDTH, Strings } from '../constants';
import { InputKeyboardType } from '../types';

interface SuggestedProductsItemProps {
  item: RecommendedProducts;
  updateQuantity: (id: number, qty: string) => void;
}

export const SuggestedProductsItem: React.FC<SuggestedProductsItemProps> = ({
  item,
  updateQuantity,
}) => {
  return (
    <View style={[globalStyles.pV16]}>
      <View style={[globalStyles.flexRowAlFlexStartJcSpaceBetn]}>
        <View>
          <View style={[globalStyles.flexRowAlCenter]}>
            <Text
              style={[
                globalStyles.poppinMedium10,
                { color: colors['lightTheme'].grey },
              ]}
            >
              {item?.skuCode}
            </Text>
            {item?.adjustments?.length && (
              <View style={[globalStyles.mH4]}>
                <PromotionTag
                  promotionType={item?.adjustments[0]?.promotionType}
                  baseQty={item?.adjustments[0]?.minQty}
                  freeQty={item?.adjustments[0]?.freeQty}
                  discount={Number(item?.adjustments[0]?.discountConfigured)}
                />
              </View>
            )}
          </View>
          <Text
            style={[
              globalStyles.poppinSemiBold16,
              globalStyles.mT2,
              { color: colors['lightTheme'].crayolaBlue },
            ]}
          >
            {titleTruncate(item?.productTitle, 25)}
          </Text>
        </View>
        <TouchableOpacity>
          <Icon
            name="trash"
            type="evilicon"
            color={colors['lightTheme'].grey}
            size={25}
            style={[globalStyles.mR16]}
          />
        </TouchableOpacity>
      </View>
      <View style={[globalStyles.flexRowAlCenter]}>
        <DetailsItem
          bulletedItem={true}
          headerColor={colors['lightTheme'].textSecondary}
          valueColor={colors['lightTheme'].textPrimary}
          header={`${Strings.CRR_STOCK}:`}
          value={item?.currentStock?.toString()}
        />
        <DetailsItem
          bulletedItem={true}
          headerColor={colors['lightTheme'].textSecondary}
          valueColor={colors['lightTheme'].textPrimary}
          header={`${Strings.TOT_SALES}:`}
          value={item?.sales?.toString()}
        />
      </View>
      <View style={[globalStyles.flexRowAlCenter]}>
        <DetailsItem
          bulletedItem={true}
          headerColor={colors['lightTheme'].textSecondary}
          valueColor={colors['lightTheme'].textPrimary}
          header={`${Strings.PTS}:`}
          value={getFormattedAmount(Number(item?.unitPrice))}
        />
        <DetailsItem
          bulletedItem={true}
          headerColor={colors['lightTheme'].textSecondary}
          valueColor={colors['lightTheme'].textPrimary}
          header={`${Strings.PTR}:`}
          value={getFormattedAmount(Number(item?.unitSalePrice))}
        />
        <DetailsItem
          bulletedItem={true}
          headerColor={colors['lightTheme'].textSecondary}
          valueColor={colors['lightTheme'].textPrimary}
          header={Strings.MARGIN}
          value={`${item?.marginPercentage}% (${getFormattedAmount(
            Number(item?.marginValue)
          )})`}
        />
      </View>
      <View style={[globalStyles.flexRowAlFlexEndJcSpaceBetn]}>
        <View>
          <DetailsItem
            bulletedItem={true}
            headerColor={colors['lightTheme'].textSecondary}
            valueColor={colors['lightTheme'].textPrimary}
            header={Strings.GST_X_INC.replace(
              'X',
              item?.taxCategory?.split('-')[1]
            )}
            value={getFormattedAmount(Number(item?.taxApplied))}
          />
          <DetailsItem
            bulletedItem={true}
            headerColor={colors['lightTheme'].textSecondary}
            valueColor={colors['lightTheme'].textPrimary}
            header={Strings.TOTAL_AMNT}
            value={getFormattedAmount(Number(item?.linePriceWithTax))}
          />
          <DetailsItem
            bulletedItem={true}
            headerColor={colors['lightTheme'].textSecondary}
            valueColor={colors['lightTheme'].textPrimary}
            header={Strings.PACK_SIZE}
            value={item?.packSize?.toString()}
          />
        </View>
        <View style={[globalStyles.flexColumnAlCenter]}>
          <Text
            style={[
              globalStyles.poppinMedium10,
              globalStyles.pV2,
              { color: colors['lightTheme'].textSecondary },
            ]}
          >
            {Strings.R_QTY}
          </Text>
          <View
            style={[
              globalStyles.borderSolid,
              globalStyles.borderRd4,
              {
                borderColor: colors['lightTheme'].steelBlueOpacity20,
              },
            ]}
          >
            <TextInput
              value={item?.recommendedQty?.toString()}
              style={[
                globalStyles.poppinBold14,
                globalStyles.padding0,
                globalStyles.pH12,
                globalStyles.textAlignCenter,
                {
                  color: colors['lightTheme'].textPrimary,
                  maxWidth: ACTUAL_WIDTH * 0.25,
                },
              ]}
              keyboardType={InputKeyboardType.NUMBER}
              onChangeText={(txt) =>
                updateQuantity(item?.productVariantId, txt)
              }
            />
          </View>
        </View>
      </View>
      <View style={[globalStyles.divider]} />
    </View>
  );
};
