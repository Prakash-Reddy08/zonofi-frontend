import { Text, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import _ from 'lodash';
import Icon from 'react-native-easy-icon';
import { Strings } from '../constants';
import { getFormattedAmount } from '../helpers';
import { SchemeTypes } from '../types';
import {
  Scheme,
  getSelectedPrincipalAccount,
  useAppSelector,
  useLazyGetSchemeQuery,
} from '@zonofi/seller-rtk-store';
import { useEffect } from 'react';
import { PromotionTag } from '../cart-stack';

interface OrderedProductsListItemProps {
  code: string;
  tag: string;
  promotionId?: string[];
  name: string;
  promotionPrice?: number;
  invoicedAmt: number;
  pts: number;
  qty: number;
  gstPercent: number;
  gstPrice: number;
  invoicedItems?: number;
  orderedAmt?: number;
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
  gstPercent,
  gstPrice,
  promotionId,
  invoicedItems,
  orderedAmt,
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

  const getPromotionText = (scheme: Scheme) => {
    let promotion = { offer: '', order: '', savings: '' };
    if (scheme) {
      const { promotionType, qtyY, discountPercentage } = scheme;
      switch (promotionType) {
        case SchemeTypes.BUYXGETY:
          promotion = {
            offer: Strings.X_FREE.replace('X', qtyY.toString()),
            order: Strings.PRODUCTS_EARNED_WRTH,
            savings: Strings.RUPEE_X.replace(
              'X',
              promotionPrice.toLocaleString()
            ),
          };
          break;
        case SchemeTypes.PRODUCTDISCOUNT:
          promotion = {
            offer: Strings.X_PERCENT_DISC.replace(
              'X',
              discountPercentage.toString()
            ),
            order: Strings.EARNED_ON_ORDER_WRTH,
            savings: Strings.RUPEE_X.replace(
              'X',
              promotionPrice.toLocaleString()
            ),
          };
          break;
        default:
          break;
      }
    }
    return promotion;
  };

  const promotion = getPromotionText(schemeResponse?.data);

  return (
    <View style={[globalStyles.pV16]}>
      <View style={[globalStyles.flexRowAlCenter]}>
        <Text
          style={[
            globalStyles.poppinMedium10,
            { color: colors['lightTheme'].grey },
          ]}
        >
          {code}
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
      >
        {name}
      </Text>
      <View style={[globalStyles.flexRowAlStartJcSpaceBetn, globalStyles.mT4]}>
        <View style={[globalStyles.flexColumn]}>
          {promotionId && !_.isEmpty(promotionId) && (
            <View style={[globalStyles.flexRowAlCenter]}>
              <Icon name="dot-single" type="entypo" color="black" />
              <Text
                style={[
                  globalStyles.poppinSemiBold10,
                  { color: colors['lightTheme'].middleGreen },
                ]}
              >
                {promotion?.offer}
              </Text>
              <Text
                style={[
                  globalStyles.poppinMedium10,
                  globalStyles.mH4,
                  { color: colors['lightTheme'].grey },
                ]}
              >
                {promotion?.order}
              </Text>
              <Text
                style={[
                  globalStyles.poppinSemiBold10,
                  { color: colors['lightTheme'].middleGreen },
                ]}
              >
                {promotion?.savings}
              </Text>
            </View>
          )}
          <View style={[globalStyles.flexRowAlCenter, globalStyles.mT2]}>
            <Icon name="dot-single" type="entypo" color="black" />
            <Text style={[globalStyles.poppinMedium10]}>
              {Strings.INVD_ITEMS}
              <Text style={[{ color: colors['lightTheme'].grey }]}>
                {` ${invoicedItems}`}
              </Text>
            </Text>
          </View>
          <View style={[globalStyles.flexRowAlCenter, globalStyles.mT2]}>
            <Icon name="dot-single" type="entypo" color="black" />
            <Text style={[globalStyles.poppinMedium10]}>
              {Strings.INVD_AMT}
              <Text style={[{ color: colors['lightTheme'].grey }]}>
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
              {Strings.PTS}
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
            style={[globalStyles.poppinSemiBold16, { alignSelf: 'flex-end' }]}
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
      <View style={[globalStyles.divider]} />
    </View>
  );
};
