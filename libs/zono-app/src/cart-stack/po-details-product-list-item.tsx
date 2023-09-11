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
import { PromotionTag } from '.';

interface PoDetailsProductListItemProps {
  code: string | number;
  tag: string;
  promotionId?: number;
  name: string;
  promotionPrice?: number;
  pts: number;
  gstPercent: string;
  gstPrice: number;
  orderedAmt?: number;
}

export const PoDetailsProductListItem: React.FC<
  PoDetailsProductListItemProps
> = ({
  code,
  tag,
  name,
  promotionPrice,
  pts,
  gstPercent,
  gstPrice,
  promotionId,
  orderedAmt,
}) => {
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const sellerWorkspaceId = selectedPrincipal?.principalWorkspaceId;
  const [fetchScheme, schemeResponse] = useLazyGetSchemeQuery();

  useEffect(() => {
    if (promotionId && !_.isNil(promotionId)) {
      fetchScheme({
        principalWorkspaceId: sellerWorkspaceId,
        id: promotionId,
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
        {/* {tag && (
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
        )} */}
        {schemeResponse?.data && (
          <PromotionTag
            promotionType={schemeResponse?.data?.promotionType}
            baseQty={Number(schemeResponse?.data?.qtyX)}
            freeQty={Number(schemeResponse?.data?.qtyY)}
            discount={Number(schemeResponse?.data?.discountPercentage)}
          />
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
          {/* {promotionId && !_.isEmpty(promotionId) && (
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
          )} */}
          <View style={[globalStyles.flexRowAlCenter, globalStyles.mT2]}>
            <Icon name="dot-single" type="entypo" color="black" />
            <Text
              style={[
                globalStyles.poppinMedium10,
                { color: colors['lightTheme'].grey },
              ]}
            >
              {Strings.PTS}
              <Text style={[{ color: colors['lightTheme'].textPrimary }]}>
                {`: ${pts}`}
              </Text>
            </Text>
          </View>
          <View style={[globalStyles.flexRowAlCenter, globalStyles.mT2]}>
            <Icon name="dot-single" type="entypo" color="black" />
            <Text
              style={[
                globalStyles.poppinMedium10,
                { color: colors['lightTheme'].grey },
              ]}
            >
              {Strings.GST_X_INC.replace('X', gstPercent.toString())}
              <Text style={[{ color: colors['lightTheme'].textPrimary }]}>
                {Strings.RUPEE_X.replace('X', gstPrice.toLocaleString())}
              </Text>
            </Text>
          </View>
          <View style={[globalStyles.flexRowAlCenter, globalStyles.mT2]}>
            <Icon name="dot-single" type="entypo" color="black" />
            <Text
              style={[
                globalStyles.poppinMedium10,
                { color: colors['lightTheme'].grey },
              ]}
            >
              {Strings.TOTAL_AMNT}
              <Text style={[{ color: colors['lightTheme'].textPrimary }]}>
                {`${getFormattedAmount(orderedAmt)}`}
              </Text>
            </Text>
          </View>
        </View>
        <Text>ADD TO CART BUTTON</Text>
      </View>
      <View style={[globalStyles.divider]} />
    </View>
  );
};
