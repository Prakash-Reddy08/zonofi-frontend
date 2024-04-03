import { Text, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import _ from 'lodash';
import Icon from 'react-native-easy-icon';
import { ACTUAL_WIDTH, Strings } from '../constants';
import { getFormattedAmount } from '../helpers';
import {
  getSelectedPrincipalAccount,
  useAppSelector,
  useLazyGetSchemeQuery,
} from '@zonofi/seller-rtk-store';
import React, { useEffect } from 'react';
import { PromotionItem, PromotionTag } from '../cart-stack';
import { Divider } from 'react-native-paper';
import { AppName, OrderVariants } from '../types';
import UltimateConfig from 'react-native-ultimate-config';

interface OrderedProductsListItemProps {
  code: string;
  tag: string;
  promotionId?: string[];
  name: string;
  promotionPrice?: number;
  invoicedAmt: number;
  pts: number;
  qty: number;
  variant?: string;
  gstPercent: number;
  gstPrice: number;
  invoicedItems?: number;
  orderedAmt?: number;
  showDivider?: boolean;
  orderNumber?: string;
  coNumber?: string;
  orderSavings?: number;
  navigateToProduct?: () => void;
}

export const OrderedProductsListItem: React.FC<
  OrderedProductsListItemProps
> = ({
  code,
  tag,
  name,
  promotionPrice,
  invoicedAmt,
  pts,
  qty,
  variant,
  gstPercent,
  gstPrice,
  promotionId,
  invoicedItems,
  orderedAmt,
  showDivider,
  orderNumber,
  coNumber,
  orderSavings,
  navigateToProduct,
}) => {
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const sellerWorkspaceId = selectedPrincipal?.principalWorkspaceId;
  const [fetchScheme, schemeResponse] = useLazyGetSchemeQuery();

  useEffect(() => {
    if (promotionId && !_.isEmpty(promotionId)) {
      fetchScheme({
        principalWorkspaceId: sellerWorkspaceId,
        id: Number(promotionId[0]),
      });
    }
  }, [promotionId, sellerWorkspaceId]);

  const orderDetails = `${Strings.SKU_X.replace('X', '')} ${code} ${
    orderNumber
      ? `${Strings.LINE_SEPARATOR} ${Strings.ORDER_X.replace(
          'X',
          orderNumber.toString()
        )}`
      : ''
  }`;

  return (
    <React.Fragment>
      <View style={[globalStyles.pV16]}>
        <View style={[globalStyles.flexRowAlCenter]}>
          <Text
            style={[
              globalStyles.poppinMedium10,
              { color: colors['lightTheme'].grey },
            ]}
          >
            {orderDetails}
          </Text>
          {tag && (
            <View
              style={[
                globalStyles.pH4,
                globalStyles.pV1,
                globalStyles.borderRd4,
                globalStyles.mL4,
                { backgroundColor: colors['lightTheme'].paleLavender },
              ]}
            >
              <Text
                style={[
                  globalStyles.poppinSemiBold10,
                  { color: colors['lightTheme'].persianIndigo },
                ]}
              >
                {tag}
              </Text>
            </View>
          )}
          {schemeResponse?.data && (
            <View style={[globalStyles.mH4]}>
              <PromotionTag
                promotionType={schemeResponse?.data?.promotionType}
                baseQty={Number(schemeResponse?.data?.minimumQty)}
                freeQty={Number(schemeResponse?.data?.qtyY)}
                discount={Number(schemeResponse?.data?.discountPercentage)}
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
          onPress={navigateToProduct}
        >
          {_.startCase(_.camelCase(name))}
        </Text>
        <View
          style={[globalStyles.flexRowAlStartJcSpaceBetn, globalStyles.mT4]}
        >
          <View
            style={[globalStyles.flexColumn, { width: ACTUAL_WIDTH * 0.5 }]}
          >
            {promotionId && !_.isEmpty(promotionId) && (
              <View style={[globalStyles.flexRowAlFlexStart]}>
                <Icon name="dot-single" type="entypo" color="black" />
                <PromotionItem
                  scheme={schemeResponse?.data}
                  savings={promotionPrice}
                />
              </View>
            )}
            {variant === OrderVariants.PO && (
              <>
                <View style={[globalStyles.flexRowAlCenter, globalStyles.mT2]}>
                  <Icon name="dot-single" type="entypo" color="black" />
                  <Text
                    style={[
                      globalStyles.poppinMedium10,
                      { color: colors['lightTheme'].textPrimary },
                    ]}
                  >
                    {Strings.CO_NUMBER}
                    <Text
                      style={[{ color: colors['lightTheme'].textSecondary }]}
                    >
                      {` ${coNumber ? coNumber : '-'}`}
                    </Text>
                  </Text>
                </View>
                <View style={[globalStyles.flexRowAlCenter, globalStyles.mT2]}>
                  <Icon name="dot-single" type="entypo" color="black" />
                  <Text
                    style={[
                      globalStyles.poppinMedium10,
                      { color: colors['lightTheme'].textPrimary },
                    ]}
                  >
                    {Strings.ORDER_SAVINGS}
                    <Text
                      style={[{ color: colors['lightTheme'].textSecondary }]}
                    >
                      {` ${orderSavings ? orderSavings : 0}`}
                    </Text>
                  </Text>
                </View>
              </>
            )}
            <View style={[globalStyles.flexRowAlCenter, globalStyles.mT2]}>
              <Icon name="dot-single" type="entypo" color="black" />
              <Text
                style={[
                  globalStyles.poppinMedium10,
                  { color: colors['lightTheme'].textPrimary },
                ]}
              >
                {Strings.INVD_ITEMS}
                <Text style={[{ color: colors['lightTheme'].textSecondary }]}>
                  {` ${invoicedItems}`}
                </Text>
              </Text>
            </View>
            <View style={[globalStyles.flexRowAlCenter, globalStyles.mT2]}>
              <Icon name="dot-single" type="entypo" color="black" />
              <Text
                style={[
                  globalStyles.poppinMedium10,
                  { color: colors['lightTheme'].textPrimary },
                ]}
              >
                {Strings.INVD_AMT}
                <Text style={[{ color: colors['lightTheme'].textSecondary }]}>
                  {` ${getFormattedAmount(invoicedAmt)}`}
                </Text>
              </Text>
            </View>
          </View>
          <View style={[globalStyles.flexColumn]}>
            <View style={[globalStyles.flexRowAlCenter]}>
              <Text
                style={[
                  globalStyles.poppinMedium10,
                  { color: colors['lightTheme'].grey },
                ]}
              >
                {UltimateConfig.APP === AppName.PHARMCONNECT
                  ? Strings.PTS
                  : Strings.PRICE}
              </Text>
              <Text
                style={[
                  globalStyles.poppinSemiBold10,
                  globalStyles.mL2,
                  { color: colors['lightTheme'].textPrimary },
                ]}
              >
                {getFormattedAmount(pts)}
              </Text>
              <Text
                style={[
                  globalStyles.poppinMedium10,
                  globalStyles.mH4,
                  { color: colors['lightTheme'].grey },
                ]}
              >
                {`X ${Strings.QTY}`}
              </Text>
              <Text
                style={[
                  globalStyles.poppinSemiBold10,
                  { color: colors['lightTheme'].textPrimary },
                ]}
              >
                {qty}
              </Text>
            </View>
            <Text
              style={[
                globalStyles.poppinSemiBold16,
                globalStyles.alignSelfFlexEnd,
                { color: colors['lightTheme'].textPrimary },
              ]}
            >
              {getFormattedAmount(orderedAmt)}
            </Text>
            <Text
              style={[
                globalStyles.poppinMedium8,
                { color: colors['lightTheme'].grey },
              ]}
            >
              {Strings.GST_X_INC_COST_Y.replace(
                'X',
                gstPercent.toString()
              ).replace('Y', gstPrice.toLocaleString())}
            </Text>
          </View>
        </View>
      </View>
      {showDivider && <Divider style={[globalStyles.divider]} />}
    </React.Fragment>
  );
};
