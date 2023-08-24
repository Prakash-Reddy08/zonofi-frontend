import { Text, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import _ from 'lodash';
import { SVGS } from '../assets';
import Icon from 'react-native-easy-icon';
import { Strings } from '../constants';
import { getFormattedAmount, getPromotionDetails } from '../helpers';
import { Tag } from '../common';
import { SchemeTypes } from '../types';
import {
  Scheme,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useLazyGetSchemeQuery,
} from '@zonofi/seller-rtk-store';
import { useEffect } from 'react';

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
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const sellerWorkspaceId = selectedPrincipal?.sellerId;
  const [fetchScheme, schemeResponse] = useLazyGetSchemeQuery();

  useEffect(() => {
    if (promotionId && !_.isEmpty(promotionId)) {
      fetchScheme({
        principalWorkspaceId: sellerWorkspaceId,
        // principalWorkspaceId: '3843ba39-b30b-441f-a9b5-dae37e69a8f8',
        id: Number(promotionId[0]),
      });
    }
  }, [promotionId, sellerWorkspaceId]);

  const getPromotion = (scheme: Scheme) => {
    if (scheme) {
      const { promotionType, qtyX, qtyY, discountPercentage } = scheme;
      const offer =
        promotionType === SchemeTypes.BUYXGETY
          ? Number(qtyY)
          : Number(discountPercentage);
      const text = getPromotionDetails(promotionType, Number(qtyX), offer);
      let backgroundColor = '';
      let textColor = '';
      let icon = undefined;
      switch (promotionType) {
        case SchemeTypes.BUYXGETY:
          backgroundColor = colors['lightTheme'].classicRose;
          textColor = colors['lightTheme'].boysenBerry;
          icon = <SVGS.FreeItem />;
          break;
        case SchemeTypes.PRODUCTDISCOUNT:
          backgroundColor = colors['lightTheme'].champagnePink;
          textColor = colors['lightTheme'].burntUmber;
          icon = (
            <Icon
              name="sale"
              type="material-community"
              color={colors['lightTheme'].burntUmber}
            />
          );
          break;
        default:
          break;
      }
      return (
        <Tag
          backgroundColor={backgroundColor}
          textColor={textColor}
          text={text}
          iconLeft={icon}
        />
      );
    }
    return null;
  };

  const getPromotionText = (scheme: Scheme) => {
    let content: string[] = [];
    if (scheme) {
      const { promotionType, qtyY, discountPercentage } = scheme;
      switch (promotionType) {
        case SchemeTypes.BUYXGETY:
          content = [
            Strings.X_FREE.replace('X', qtyY.toString()),
            Strings.PRODUCTS_EARNED_WRTH,
            Strings.RUPEE_X.replace('X', promotionPrice.toLocaleString()),
          ];
          break;
        case SchemeTypes.PRODUCTDISCOUNT:
          content = [
            Strings.X_PERCENT_DISC.replace('X', discountPercentage.toString()),
            Strings.EARNED_ON_ORDER_WRTH,
            Strings.RUPEE_X.replace('X', promotionPrice.toLocaleString()),
          ];
          break;
        default:
          break;
      }
    }
    return !_.isEmpty(content) ? (
      <>
        <Text
          style={[
            globalStyles.poppinSemiBold10,
            { color: colors['lightTheme'].middleGreen },
          ]}
        >
          {content[0]}
        </Text>
        <Text
          style={[
            globalStyles.poppinMedium10,
            globalStyles.mH4,
            { color: colors['lightTheme'].grey },
          ]}
        >
          {content[1]}
        </Text>
        <Text
          style={[
            globalStyles.poppinSemiBold10,
            { color: colors['lightTheme'].middleGreen },
          ]}
        >
          {content[2]}
        </Text>
      </>
    ) : null;
  };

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
        {schemeResponse?.data && getPromotion(schemeResponse?.data)}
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
              {getPromotionText(schemeResponse?.data)}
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
