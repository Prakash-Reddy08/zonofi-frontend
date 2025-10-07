import { View } from 'react-native';
import { ThreeVerticalSectionsCard } from '../bottom-navigation-stack';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import Icon from 'react-native-easy-icon';
import { Strings } from '../locales';
import { ACTUAL_WIDTH } from '../constants';
import { Scheme } from '@zonofi/seller-rtk-store';
import { AddToCartVariant, SchemeTypes, Status } from '../types';
import { getSchemeStartEndDates, getSchemeStatusConfig } from '../helpers';
import { AddToCart, Divider, Text } from '../common';
import moment from 'moment';
import { PromotionTag } from '../cart-stack';
import _ from 'lodash';
import { i18nService } from '@zonofi/i18n';

interface SchemesInfoCardProps {
  schemeItem: Scheme;
  onPress: (id: number) => void;
  isHideAddToCartOrOrder?: boolean;
}

export const SchemesInfoCard: React.FC<SchemesInfoCardProps> = ({
  schemeItem,
  onPress,
  isHideAddToCartOrOrder,
}) => {
  const { dates } = getSchemeStartEndDates(
    schemeItem?.startsAt,
    schemeItem?.endsAt
  );
  const { status: statusText } = getSchemeStatusConfig(
    schemeItem?.startsAt,
    schemeItem?.endsAt
  );

  const promotionType = schemeItem.promotionType;

  const isBuyXGetY = promotionType === SchemeTypes.BUYXGETY;
  const isProductDiscount = promotionType === SchemeTypes.PRODUCTDISCOUNT;

  const cartProduct = {
    productVariantId: Number(
      JSON.parse(
        isBuyXGetY
          ? (schemeItem.variantIdsX ?? '[0]')
          : (schemeItem.productVariantIds ?? '[0]')
      )[0]
    ),
    baseUom: schemeItem.baseUom ? schemeItem.baseUom : '-',
    minOrderQty:
      (isBuyXGetY ? Number(schemeItem.qtyXFrom) : schemeItem.minimumQty) ?? 1,
    maxOrderQty:
      (isBuyXGetY ? Number(schemeItem.qtyXTo) : schemeItem.maximumQty) ?? 100,
    packSize: schemeItem?.packSize ?? '1',
  };
  return (
    <ThreeVerticalSectionsCard
      containerStyles={[globalStyles.mV6]}
      border={true}
      onPress={() => onPress(schemeItem?.id)}
      firstSection={
        <View style={[globalStyles.flexColumn]}>
          <View style={[globalStyles.flexRowAlCenter, globalStyles.mB3]}>
            <View style={[globalStyles.flexRowAlCenter]}>
              <Text style={[globalStyles.textSecondaryGreyHmedium12]}>
                {`${Strings.SKU_X.replace('X', '')}`}
              </Text>
              <Text
                style={[
                  globalStyles.ttHovesMedium12,
                  {
                    color: colors['lightTheme'].textPrimaryGrey,
                    maxWidth: isBuyXGetY
                      ? ACTUAL_WIDTH * 0.5
                      : ACTUAL_WIDTH * 0.41,
                  },
                ]}
                numberOfLines={1}
              >
                {isBuyXGetY
                  ? schemeItem?.skusX?.toString()
                  : isProductDiscount
                    ? schemeItem?.sku?.toString()
                    : '-'}
              </Text>
            </View>
            {Status.ACTIVE === statusText ? (
              <Icon
                type="material-community"
                name="check-decagram"
                size={14}
                style={[
                  { color: colors['lightTheme'].checkGreen },
                  globalStyles.mH8,
                ]}
              />
            ) : (
              <Icon
                type="entypo"
                name="back-in-time"
                size={14}
                style={[
                  { color: colors['lightTheme'].danger },
                  globalStyles.mH8,
                ]}
              />
            )}
            <PromotionTag
              promotionType={schemeItem?.promotionType}
              baseQty={
                isBuyXGetY ? Number(schemeItem.qtyXFrom) : schemeItem.minimumQty
              }
              freeQty={Number(schemeItem?.qtyY)}
              discount={Number(schemeItem?.discountPercentage)}
            />
          </View>
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              { color: colors['lightTheme'].primaryTextBlack },
            ]}
          >
            {_.startCase(_.camelCase(schemeItem?.title))}
          </Text>
        </View>
      }
      secondSection={
        <View style={[globalStyles.flexColumn, globalStyles.mT8]}>
          <View style={[globalStyles.flexRowAlCenter]}>
            <View style={[globalStyles.flexRowAlCenter]}>
              <SVGS.SchemeCode />
              <Text
                style={[
                  globalStyles.ttHovesMedium14,
                  globalStyles.mH4,
                  { color: colors['lightTheme'].textSecondaryGRey },
                ]}
              >
                {Strings.CODE}
              </Text>
              <Text
                style={[
                  globalStyles.ttHovesMedium14,
                  { color: colors['lightTheme'].primaryTextBlack },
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
                  globalStyles.ttHovesMedium14,
                  globalStyles.mH4,
                  { color: colors['lightTheme'].textSecondaryGRey },
                ]}
              >
                {Strings.MOQ}
              </Text>
              <Text
                style={[
                  globalStyles.ttHovesMedium14,
                  { color: colors['lightTheme'].grass },
                ]}
              >
                {schemeItem?.minimumQty}
              </Text>
            </View>
          </View>
          <View style={[globalStyles.flexRowAlCenter, globalStyles.mT3]}>
            <SVGS.Calendar />
            <Text
              style={[
                globalStyles.ttHovesMedium14,
                globalStyles.mH4,
                { color: colors['lightTheme'].textSecondaryGRey },
              ]}
            >
              {Strings.VALID}
            </Text>
            <Text
              style={[
                globalStyles.ttHovesMedium14,
                globalStyles.mH4,
                { color: colors['lightTheme'].primaryTextBlack },
              ]}
            >
              {dates}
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
              <Text
                style={[
                  globalStyles.ttHovesMedium14,
                  { color: colors['lightTheme'].textSecondaryGRey },
                ]}
              >
                {Strings.PTS}
              </Text>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold18,
                  globalStyles.mL4,
                  { color: colors['lightTheme'].textPrimary },
                ]}
              >
                {schemeItem?.pts
                  ? `${i18nService.getCurrencySymbol()}${i18nService.convertToMajorCurrency(Number(schemeItem.pts) || 0)}`
                  : '-'}
              </Text>
            </View>
            {!isHideAddToCartOrOrder && (
              <AddToCart
                selectedOrder={cartProduct}
                isDisabled={
                  moment(schemeItem.endsAt).isBefore(moment()) ||
                  moment(schemeItem.startsAt).isAfter(moment())
                }
                variant={AddToCartVariant.LIST}
              />
            )}
          </View>
        </>
      }
    />
  );
};
