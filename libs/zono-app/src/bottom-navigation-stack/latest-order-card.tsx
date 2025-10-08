import React from 'react';
import {
  StyleProp,
  StyleSheet,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { getCalculatedAmount } from '@zonofi/common';
import {
  OrderData,
  OrderImportSourceEnum,
  TrackEventType,
} from '@zonofi/seller-rtk-store';
import { camelCase, isEmpty, startCase } from 'lodash';
import moment from 'moment';
import { SVGS } from '../assets';
import { Divider, getOrderSvg, ListShimmerLoader, Text } from '../common';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../constants';
import {
  FileTypeEnum,
  getImportSource,
  getOrderStatus,
  getOrderStyle,
} from '../helpers';
import { colors, globalStyles } from '../styles';
import { OrderTagChip } from '../order-stack';
import { ThreeVerticalSectionsCard } from './three-vertical-sections-card';
import { HeaderWithSub } from './header-with-sub';
import { Strings } from '../locales';

interface LatestOrderCardProps {
  orderItem?: OrderData;
  isLatest: boolean;
  onPress?: (orderId: string, customerId?: string) => void;
  onLatestPress?: () => void;
  isLoading?: boolean;
  containerStyles?: StyleProp<ViewStyle>;
  isSelectable?: boolean;
  selectedIds?: string[];
}

const TAGS_SHOW_COUNT = 3;
const LatestOrderCardView: React.FC<LatestOrderCardProps> = ({
  orderItem,
  isLatest = true,
  onPress,
  onLatestPress,
  isLoading = false,
  containerStyles = [],
  isSelectable = false,
  selectedIds = [],
}) => {
  const importSource =
    orderItem?.userType === Strings.UPC_SALES
      ? getImportSource(Strings.UPC_SALES, FileTypeEnum.ORDER)
      : getImportSource(
          orderItem?.poFile?.importSource || '',
          FileTypeEnum.ORDER
        );

  const orderStyle = getOrderStyle(orderItem?.status || '');
  const extraTagsCount = orderItem?.tags.length - 3;

  const isSelected = selectedIds?.includes(String(orderItem?.id));

  return isLoading ? (
    <ListShimmerLoader
      height={ACTUAL_HEIGHT * 0.19}
      width={ACTUAL_WIDTH * 0.94}
      shimmerStyle={[globalStyles.mV6]}
    />
  ) : (
    <ThreeVerticalSectionsCard
      eventType={TrackEventType.CLICKS_ON_ORDER_DETAILS}
      isShowDefaultContainerStyle={false}
      containerStyles={[getStyles(isLatest).containerStyle, containerStyles]}
      onPress={() =>
        onPress &&
        onPress(
          (!isSelectable &&
          orderItem?.poFile?.importSource !== OrderImportSourceEnum.MANUAL
            ? orderItem?.poFile?.id
            : String(orderItem?.id)) || '',
          orderItem?.customerId
        )
      }
      firstSection={
        <View>
          {isLatest && (
            <View
              style={[
                globalStyles.flexRowAlCenterJcSpaceBetn,
                globalStyles.pH12,
                globalStyles.topBorderR16,
                globalStyles.borderSolidBottomWidth1,
                {
                  backgroundColor: colors['lightTheme'].silverGray,
                  borderBottomColor: colors['lightTheme'].chineseWhite,
                },
              ]}
            >
              <Text
                style={[
                  globalStyles.ttHovesDemiBold12,
                  globalStyles.lineHeight18,
                  globalStyles.letterSpaceOneAndtwoTenth,
                  {
                    color: colors['lightTheme'].black,
                  },
                ]}
              >
                {Strings.LATEST_ORDER}
              </Text>
              <TouchableOpacity
                onPress={onLatestPress}
                style={[
                  globalStyles.flexRowAlCenterJcCenter,
                  globalStyles.p12,
                  globalStyles.pH2,
                ]}
              >
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold14,
                    { color: colors['lightTheme'].textFour },
                  ]}
                >
                  {Strings.VIEW_ALL}
                </Text>
              </TouchableOpacity>
            </View>
          )}

          <View style={[getStyles(isLatest).firstSection]}>
            <View
              style={[globalStyles.flexRowAlCenterJcCenter, globalStyles.gap16]}
            >
              {isSelectable ? (
                isSelected ? (
                  <SVGS.SquareSelected />
                ) : (
                  <SVGS.SquareUnselected />
                )
              ) : (
                <></>
              )}
              <View
                style={[
                  globalStyles.alignSelfFlexStart,
                  !isLatest && globalStyles.mB4,
                ]}
              >
                <View>
                  <SVGS.LatestOrder />
                  <View
                    style={[
                      globalStyles.posAbsolute,
                      globalStyles.posBottom0,
                      globalStyles.posRight0,
                      {
                        backgroundColor: colors['lightTheme'].white,
                        width: 18,
                        height: 18,
                      },
                      globalStyles.flexRowAlCenterJcCenter,
                      globalStyles.borderRd4,
                    ]}
                  >
                    {getOrderSvg(importSource?.text)}
                  </View>
                </View>
              </View>
              <View style={[globalStyles.gap4, globalStyles.flex1]}>
                <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
                  <Text
                    style={[
                      globalStyles.ttHovesMedium16,
                      globalStyles.flexShrink1,
                      { color: colors['lightTheme'].primaryTextBlack },
                    ]}
                  >
                    {startCase(
                      camelCase(
                        orderItem?.customerFirmName ||
                          orderItem?.customerName ||
                          Strings.NOT_AVAILABLE
                      )
                    )}
                  </Text>

                  <Text
                    style={[
                      globalStyles.pH8,
                      globalStyles.pV2,
                      globalStyles.borderRd4,
                      globalStyles.flexWrap,
                      globalStyles.ttHovesMedium12,
                      {
                        maxWidth: ACTUAL_WIDTH * 0.3,
                        color: orderStyle.text,
                        backgroundColor: !isEmpty(orderItem?.status)
                          ? orderStyle.backgroundColor
                          : colors['lightTheme'].transparent,
                      },
                    ]}
                  >
                    {getOrderStatus(orderItem?.status as string)}
                  </Text>
                </View>

                <Text
                  style={[
                    globalStyles.ttHovesMedium12,
                    globalStyles.lineHeight18,
                    {
                      color: colors['lightTheme'].textSecondary,
                    },
                  ]}
                >
                  {`Order ${orderItem?.orderMetaData?.refOrderNumber || 'N/A'}`}
                </Text>
              </View>
            </View>
          </View>
        </View>
      }
      secondSection={
        <>
          <Divider style={getStyles(isLatest).divider} />
          <View style={getStyles(isLatest).secondSection}>
            <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
              <HeaderWithSub
                headerFontStyle={globalStyles.ttHovesMedium12}
                subFontStyle={globalStyles.ttHovesMedium14}
                header={Strings.ORDERED_DATE}
                sub={
                  moment(orderItem?.documentDate).format('MMM DD, YYYY') ?? '-'
                }
                alignContents="flex-start"
              />
              <HeaderWithSub
                headerFontStyle={globalStyles.ttHovesMedium12}
                subFontStyle={globalStyles.ttHovesMedium14}
                header={Strings.SKU_COUNT}
                sub={orderItem?.skucount?.toString()}
                alignContents="flex-start"
              />
              <HeaderWithSub
                headerFontStyle={globalStyles.ttHovesMedium12}
                subFontStyle={globalStyles.ttHovesMedium14}
                header={Strings.ORDER_AMOUNT}
                sub={getCalculatedAmount(orderItem?.totalWithTax || '0', true)}
                alignContents="flex-start"
              />
            </View>
            {orderItem?.tags.length > 0 && (
              <View
                style={[
                  globalStyles.flexRow,
                  globalStyles.gap6,
                  globalStyles.flexWrap,
                ]}
              >
                {orderItem?.tags
                  .slice(
                    0,
                    TAGS_SHOW_COUNT < orderItem?.tags?.length
                      ? TAGS_SHOW_COUNT
                      : orderItem?.tags?.length
                  )
                  .map((tag: unknown) => (
                    <OrderTagChip key={tag?.id} tagName={tag?.name} />
                  ))}
                {extraTagsCount > 0 && (
                  <OrderTagChip tagName={`+${extraTagsCount}`} />
                )}
              </View>
            )}
          </View>
        </>
      }
    />
  );
};

export const LatestOrderCard = React.memo(LatestOrderCardView);

const getStyles = (isLatest: boolean) =>
  StyleSheet.create({
    containerStyle: isLatest
      ? {
          ...globalStyles.borderRd16,
          marginBottom: 0,
        }
      : {
          ...globalStyles.p16,
          ...globalStyles.borderRd14,
          ...globalStyles.borderWidth1,
          borderColor: colors['lightTheme'].snowColor,
        },
    divider: {
      height: 1,
      backgroundColor: colors['lightTheme'].background,
      marginHorizontal: isLatest ? 16 : 0,
      marginVertical: 12,
    },
    firstSection: {
      ...globalStyles.flexRowAlCenterJcSpaceBetn,
      ...(isLatest ? globalStyles.pH16 : {}),
      ...(isLatest ? globalStyles.pT16 : {}),
    },
    secondSection: {
      ...globalStyles.gap12,
      ...(isLatest ? globalStyles.pH16 : {}),
      ...(isLatest ? globalStyles.pB16 : {}),
    },
  });
