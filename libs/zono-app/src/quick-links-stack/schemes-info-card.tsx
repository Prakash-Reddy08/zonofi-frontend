import { Text, View } from 'react-native';
import { ThreeVerticalSectionsCard } from '../bottom-navigation-stack';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import Icon from 'react-native-easy-icon';
import { Strings } from '../constants';
import { Scheme } from '@zonofi/seller-rtk-store';
import UltimateConfig from 'react-native-ultimate-config';
import { AppName, SchemeTypes } from '../types';
import { getSchemeStartEndDates, getSchemeStatusConfig } from '../helpers';
import { AddToCart, Tag } from '../common';
import moment from 'moment';
import { PromotionTag } from '../cart-stack';
import _ from 'lodash';

interface SchemesInfoCardProps {
  schemeItem: Scheme;
  onPress: (id: number) => void;
}

export const SchemesInfoCard: React.FC<SchemesInfoCardProps> = ({
  schemeItem,
  onPress,
}) => {
  const { dates } = getSchemeStartEndDates(
    schemeItem?.startsAt,
    schemeItem?.endsAt
  );
  const {
    status: statusText,
    color: statusColor,
    backgroundColor: statusBackgroundColor,
  } = getSchemeStatusConfig(schemeItem?.startsAt, schemeItem?.endsAt);

  const promotionType = schemeItem.promotionType;

  const isBuyXGetY = promotionType === SchemeTypes.BUYXGETY;
  const isProductDiscount = promotionType === SchemeTypes.PRODUCTDISCOUNT;

  const cartProduct = {
    id: Number(
      JSON.parse(
        isBuyXGetY
          ? schemeItem.variantIdsX ?? '[0]'
          : schemeItem.productVariantIds ?? '[0]'
      )[0]
    ),
    baseUom: schemeItem.baseUom ? schemeItem.baseUom : '-',
    minOrderQty: isBuyXGetY
      ? Number(schemeItem.qtyXFrom)
      : schemeItem.minimumQty ?? 1,
    maxOrderQty: isBuyXGetY
      ? Number(schemeItem.qtyXTo)
      : schemeItem.maximumQty ?? 100,
    packSize: schemeItem?.packSize ?? '1',
  };
  return (
    <ThreeVerticalSectionsCard
      border={true}
      onPress={() => onPress(schemeItem?.id)}
      firstSection={
        <View style={[globalStyles.flexColumn]}>
          <View style={[globalStyles.flexRowAlCenter, globalStyles.mB3]}>
            <Text
              style={[
                globalStyles.poppinMedium10,
                { color: colors['lightTheme'].grey },
              ]}
            >
              {`${Strings.SKU_X.replace(
                'X',
                isBuyXGetY
                  ? schemeItem?.skusX?.toString()
                  : isProductDiscount
                  ? schemeItem?.sku?.toString()
                  : '-'
              )}`}
            </Text>
            <Tag
              containerStyle={[globalStyles.mH4]}
              text={statusText}
              backgroundColor={statusBackgroundColor}
              textColor={statusColor}
              variant="small"
            />
            <PromotionTag
              promotionType={schemeItem?.promotionType}
              baseQty={Number(schemeItem?.minimumQty)}
              freeQty={Number(schemeItem?.qtyY)}
              discount={Number(schemeItem?.discountPercentage)}
            />
          </View>
          <Text
            style={[
              globalStyles.poppinSemiBold16,
              { color: colors['lightTheme'].crayolaBlue },
            ]}
          >
            {_.startCase(_.camelCase(schemeItem?.title))}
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
              {dates}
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
              {UltimateConfig.APP === AppName.PHARMCONNECT
                ? Strings.PTS
                : Strings.PRICE}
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
          <AddToCart
            selectedOrder={cartProduct}
            isDisabled={
              moment(schemeItem.endsAt).isBefore(moment()) ||
              moment(schemeItem.startsAt).isAfter(moment())
            }
            variant="list"
          />
        </View>
      }
    />
  );
};
