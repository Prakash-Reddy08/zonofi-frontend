import { Text, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import _ from 'lodash';
import { SVGS } from '../assets';
import Icon from 'react-native-easy-icon';
import { Strings } from '../constants';

interface OrderedProductsListItemProps {
  code: string;
  tag: string;
  promotionType?: string;
  promotion?: string;
  name: string;
  freeQty?: number;
  promotionPrice?: number;
  discount?: number;
  invoicedAmt: number;
  pts: number;
  qty: number;
  gstPercent: number;
  gstPrice: number;
}

export const OrderedProductsListItem: React.FC<
  OrderedProductsListItemProps
> = ({
  code,
  tag,
  promotionType,
  promotion,
  name,
  freeQty,
  promotionPrice,
  discount,
  invoicedAmt,
  pts,
  qty,
  gstPercent,
  gstPrice,
}) => {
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
        {!_.isUndefined(promotionType) && promotionType === 'free' && (
          <View
            style={[
              globalStyles.pH4,
              globalStyles.pV1,
              globalStyles.mL4,
              globalStyles.borderRd4,
              globalStyles.flexRowAlCenter,
              { backgroundColor: colors['lightTheme'].classicRose },
            ]}
          >
            <SVGS.FreeItem />
            <Text
              style={[
                globalStyles.poppinSemiBold10,
                { color: colors['lightTheme'].boysenBerry },
              ]}
            >
              {promotion}
            </Text>
          </View>
        )}
        {!_.isUndefined(promotionType) && promotionType === 'buy_x' && (
          <View
            style={[
              globalStyles.pH4,
              globalStyles.pV1,
              globalStyles.mL4,
              globalStyles.borderRd4,
              globalStyles.flexRowAlCenter,
              { backgroundColor: colors['lightTheme'].champagnePink },
            ]}
          >
            <Icon
              name="sale"
              type="material-community"
              color={colors['lightTheme'].burntUmber}
            />
            <Text
              style={[
                globalStyles.poppinSemiBold10,
                { color: colors['lightTheme'].burntUmber },
              ]}
            >
              {promotion}
            </Text>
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
          {promotionType === 'free' && (
            <View style={[globalStyles.flexRowAlCenter]}>
              <Icon name="dot-single" type="entypo" color="black" />
              <Text
                style={[
                  globalStyles.poppinSemiBold10,
                  { color: colors['lightTheme'].middleGreen },
                ]}
              >
                {Strings.X_FREE.replace('X', freeQty.toString())}
              </Text>
              <Text
                style={[
                  globalStyles.poppinMedium10,
                  globalStyles.mH4,
                  { color: colors['lightTheme'].grey },
                ]}
              >
                {Strings.PRODUCTS_EARNED_WRTH}
              </Text>
              <Text
                style={[
                  globalStyles.poppinSemiBold10,
                  { color: colors['lightTheme'].middleGreen },
                ]}
              >
                {Strings.RUPEE_X.replace('X', promotionPrice.toLocaleString())}
              </Text>
            </View>
          )}
          {promotionType === 'buy_x' && (
            <View style={[globalStyles.flexRowAlCenter]}>
              <Icon name="dot-single" type="entypo" color="black" />
              <Text
                style={[
                  globalStyles.poppinSemiBold10,
                  { color: colors['lightTheme'].middleGreen },
                ]}
              >
                {Strings.X_PERCENT_DISC.replace('X', discount.toString())}
              </Text>
              <Text
                style={[
                  globalStyles.poppinMedium10,
                  globalStyles.mH4,
                  { color: colors['lightTheme'].grey },
                ]}
              >
                {Strings.EARNED_ON_ORDER_WRTH}
              </Text>
              <Text
                style={[
                  globalStyles.poppinSemiBold10,
                  { color: colors['lightTheme'].middleGreen },
                ]}
              >
                {Strings.RUPEE_X.replace('X', promotionPrice.toLocaleString())}
              </Text>
            </View>
          )}
          <View style={[globalStyles.flexRowAlCenter, globalStyles.mT2]}>
            <Icon name="dot-single" type="entypo" color="black" />
            <Text style={[globalStyles.poppinMedium10]}>
              {Strings.INVD_ITEMS}
              <Text style={[{ color: colors['lightTheme'].grey }]}>
                {` 45`}
              </Text>
            </Text>
          </View>
          <View style={[globalStyles.flexRowAlCenter, globalStyles.mT2]}>
            <Icon name="dot-single" type="entypo" color="black" />
            <Text style={[globalStyles.poppinMedium10]}>
              {Strings.INVD_ITEMS}
              <Text style={[{ color: colors['lightTheme'].grey }]}>
                {` ${Strings.RUPEE_X.replace(
                  'X',
                  invoicedAmt.toLocaleString()
                )}`}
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
              {Strings.RUPEE_X.replace('X', pts.toString())}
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
            {Strings.RUPEE_X.replace('X', invoicedAmt.toLocaleString())}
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
  );
};
