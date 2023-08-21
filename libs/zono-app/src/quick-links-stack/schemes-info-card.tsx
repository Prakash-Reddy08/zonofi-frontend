import { Text, View } from 'react-native';
import { ThreeVerticalSectionsCard } from '../bottom-navigation-stack';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import Icon from 'react-native-easy-icon';
import { TouchableOpacity } from 'react-native';
import { Strings } from '../constants';
import { Scheme } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { useEffect } from 'react';

export enum SchemeTypes {
  BUYXGETY = 'buy_x_get_y_free',
  PRODUCTDISCOUNT = 'products_percentage_discount',
}
interface SchemesInfoCardProps {
  schemeItem: Scheme;
}

const ICON_SIZE_TRASH = 20;
const ICON_SIZE_PLUS = 22;
export const SchemesInfoCard: React.FC<SchemesInfoCardProps> = ({
  schemeItem,
}) => {
  const getStartEndDates = (scheme: Scheme) => {
    const now = moment();
    const startMoment = moment(scheme?.startsAt);
    const endMoment = moment(scheme?.endsAt);

    const isComingSoon = startMoment?.isAfter(now);
    const isExpired = endMoment?.isBefore(now);
    const title = isComingSoon
      ? `Starts on ${startMoment?.format('Do MMMM YYYY')}`
      : isExpired
      ? `Expired on ${endMoment?.format('Do MMMM YYYY')}`
      : `${startMoment?.format('Do MMMM')} - ${endMoment?.format(
          'Do MMMM YYYY'
        )}`;

    return title;
  };

  const promotionType = schemeItem.promotionType;

  const isBuyXGetY =
    promotionType === SchemeTypes.BUYXGETY || promotionType === 'buy_x_get_y';
  const isProductDiscount =
    promotionType === 'product_discount' ||
    promotionType === SchemeTypes.PRODUCTDISCOUNT;

  return (
    <ThreeVerticalSectionsCard
      firstSection={
        <View style={[globalStyles.flexColumn]}>
          <View style={[globalStyles.flexRowAlCenter, globalStyles.mB3]}>
            <Text
              style={[
                globalStyles.poppinMedium10,
                { color: colors['lightTheme'].grey },
              ]}
            >
              {isBuyXGetY
                ? schemeItem.skusX
                : isProductDiscount
                ? schemeItem.sku
                : '-'}
            </Text>
          </View>
          <Text
            style={[
              globalStyles.poppinSemiBold16,
              { color: colors['lightTheme'].crayolaBlue },
            ]}
          >
            {schemeItem?.title}
          </Text>
        </View>
      }
      secondSection={
        <View style={[globalStyles.flexColumn, globalStyles.mT10]}>
          <View style={[globalStyles.flexRowAlCenter]}>
            <View style={[globalStyles.flexRowAlCenter]}>
              <SVGS.SchemeCode />
              <Text
                style={[
                  globalStyles.poppinMedium12,
                  globalStyles.mH4,
                  { color: colors['lightTheme'].grey },
                ]}
              >
                {Strings.SCHEME_CODE}
              </Text>
              <Text
                style={[
                  globalStyles.poppinMedium12,
                  { color: colors['lightTheme'].textPrimary },
                ]}
              >
                {schemeItem?.id}
              </Text>
            </View>
            <Icon name="dot-single" type="entypo" color="black" />
            <View style={[globalStyles.flexRowAlCenter]}>
              <SVGS.MinQty />
              <Text
                style={[
                  globalStyles.poppinMedium12,
                  globalStyles.mH4,
                  { color: colors['lightTheme'].grey },
                ]}
              >
                {Strings.MIN_QTY}
              </Text>
              <Text
                style={[
                  globalStyles.poppinMedium12,
                  { color: colors['lightTheme'].textPrimary },
                ]}
              >
                {schemeItem?.minimumQty}
              </Text>
            </View>
          </View>
          <View style={[globalStyles.flexRowAlCenter, globalStyles.mT10]}>
            <SVGS.Calendar />
            <Text
              style={[
                globalStyles.poppinMedium12,
                globalStyles.mH4,
                { color: colors['lightTheme'].textPrimary },
              ]}
            >
              {getStartEndDates(schemeItem)}
            </Text>
          </View>
        </View>
      }
      thirdSection={
        <View
          style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mT12]}
        >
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
                globalStyles.poppinSemiBold16,
                globalStyles.mL4,
                { color: colors['lightTheme'].textPrimary },
              ]}
            >
              {schemeItem.pts
                ? `₹${(Number(schemeItem.pts) / 100 ?? 0).toFixed(2)}`
                : '-'}
            </Text>
          </View>
          {/* {schemeItem === 2 ? (
            <View
              style={[
                globalStyles.flexRowAlCenterJcSpaceAr,
                globalStyles.borderRd4,
                {
                  borderStyle: 'solid',
                  borderWidth: 1,
                  borderColor: colors['lightTheme'].steelBlue,
                },
              ]}
            >
              <TouchableOpacity
                style={[
                  globalStyles.padding7,
                  globalStyles.borderRd4,
                  {
                    backgroundColor: colors['lightTheme'].red10Opacity,
                  },
                ]}
              >
                <Icon
                  name="trash-outline"
                  type="ionicon"
                  color={colors['lightTheme'].red}
                  size={ICON_SIZE_TRASH}
                />
              </TouchableOpacity>

              <View style={[globalStyles.pV7, globalStyles.pH13]}>
                <Text
                  style={[
                    globalStyles.poppinBold14,
                    {
                      color: colors['lightTheme'].textPrimary,
                    },
                  ]}
                >
                  50
                </Text>
              </View>
              <TouchableOpacity
                style={[
                  globalStyles.padding7,
                  globalStyles.borderRd3,
                  {
                    backgroundColor: colors['lightTheme'].crayolaBlue,
                  },
                ]}
              >
                <Icon
                  name="plus"
                  type="antdesign"
                  color={colors['lightTheme'].white}
                  size={ICON_SIZE_PLUS}
                />
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity
              style={[
                globalStyles.pH12,
                globalStyles.pV6,
                globalStyles.borderRd4,
                { backgroundColor: colors['lightTheme'].crayolaBlue },
              ]}
            >
              <Text
                style={[
                  globalStyles.poppinSemiBold14,
                  { color: colors['lightTheme'].textTertiary },
                ]}
              >
                {Strings.ADD_TO_CART}
              </Text>
            </TouchableOpacity>
          )} */}

          <TouchableOpacity
            style={[
              globalStyles.pH12,
              globalStyles.pV6,
              globalStyles.borderRd4,
              { backgroundColor: colors['lightTheme'].crayolaBlue },
            ]}
          >
            <Text
              style={[
                globalStyles.poppinSemiBold14,
                { color: colors['lightTheme'].textTertiary },
              ]}
            >
              {Strings.ADD_TO_CART}
            </Text>
          </TouchableOpacity>
        </View>
      }
    />
  );
};
