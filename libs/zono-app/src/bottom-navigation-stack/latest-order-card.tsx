import { SCREEN_WIDTH } from '@gorhom/bottom-sheet';
import { getCalculatedAmount } from '@zonofi/common';
import { OrderData, OrderImportSourceEnum } from '@zonofi/seller-rtk-store';
import { camelCase, isEmpty, startCase } from 'lodash';
import moment from 'moment';
import React from 'react';
import {
  ActivityIndicator,
  StyleProp,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { Divider } from 'react-native-paper';
import UltimateConfig from 'react-native-ultimate-config';
import { SVGS } from '../assets';
import { getOrderSvg } from '../common';
import { Strings } from '../constants';
import {
  FileTypeEnum,
  getImportSource,
  getOrderStatus,
  getOrderStyle,
} from '../helpers';
import { colors, globalStyles } from '../styles';
import { AppName } from '../types';
import { HeaderWithSub } from './header-with-sub';
import { ThreeVerticalSectionsCard } from './three-vertical-sections-card';

interface LatestOrderCardProps {
  orderItem?: OrderData;
  isLatest: boolean;
  onPress?: (orderId: string, customerId?: string) => void;
  onLatestPress?: () => void;
  isLoading?: boolean;
  onDownloadPress?: () => void;
  showShadow?: boolean;
  containerStyles?: StyleProp<ViewStyle>;
  isShowCustomerName?: boolean;
}

const ICON_SIZE = 15;
const LatestOrderCardView: React.FC<LatestOrderCardProps> = ({
  orderItem,
  isLatest = true,
  onPress,
  onLatestPress,
  isLoading = false,
  onDownloadPress,
  showShadow = true,
  containerStyles = [],
  isShowCustomerName = false,
}) => {
  const svgTopPadding = isLatest ? [globalStyles.mT4] : [];

  const svgPadding = isLatest
    ? [globalStyles.pH18, globalStyles.pV8, globalStyles.pB18]
    : [globalStyles.pB14];

  const lastSection = isLatest
    ? [globalStyles.pH20, globalStyles.pV18]
    : [globalStyles.pV2, globalStyles.pT16];

  const importSource =
    orderItem?.userType === Strings.UPC_SALES
      ? getImportSource(Strings.UPC_SALES, FileTypeEnum.ORDER)
      : getImportSource(orderItem?.poFile?.importSource, FileTypeEnum.ORDER);

  const isZonoDigital = UltimateConfig.APP === AppName.ZONO_DIGITAL;
  const orderStyle = getOrderStyle(orderItem?.status);
  return isLoading ? (
    <View
      style={[
        globalStyles.pH12,
        globalStyles.pV16,
        globalStyles.mV12,
        globalStyles.borderRd8,
        {
          backgroundColor: colors['lightTheme'].secondary,
        },
      ]}
    >
      <ActivityIndicator />
    </View>
  ) : (
    <ThreeVerticalSectionsCard
      containerStyles={containerStyles}
      showShadow={true}
      onPress={() =>
        onPress(
          orderItem?.poFile?.importSource !== OrderImportSourceEnum.MANUAL
            ? orderItem?.poFile?.id
            : String(orderItem?.id),
          orderItem?.customerId
        )
      }
      isShowDefaultContainerStyle={!isLatest}
      firstSection={
        <>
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
                  isZonoDigital
                    ? globalStyles.ttHovesDemiBold12
                    : globalStyles.poppinBlack16,
                  isZonoDigital && globalStyles.lineHeight18,
                  isZonoDigital && globalStyles.letterSpaceOneAndtwoTenth,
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
                    isZonoDigital
                      ? globalStyles.ttHovesDemiBold14
                      : globalStyles.poppinSemiBold12,
                    {
                      color: colors['lightTheme'].textFour,
                    },
                  ]}
                >
                  {Strings.VIEW_ALL}
                </Text>
              </TouchableOpacity>
            </View>
          )}
          <View
            style={[
              globalStyles.flexRowAlCenterJcSpaceBetn,
              !isLatest && globalStyles.mB4,
              svgPadding,
            ]}
          >
            <View style={[globalStyles.flexRow, globalStyles.gap12]}>
              <View style={[globalStyles.flexColumn, svgTopPadding]}>
                <View style={[isLatest ? globalStyles.pT1 : globalStyles.pT4]}>
                  <SVGS.LatestOrder />
                </View>
                <View
                  style={[
                    {
                      position: 'absolute',
                      bottom: 0,
                      right: 0,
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
              <View style={[globalStyles.flex1]}>
                <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
                  <View style={[globalStyles.mT3]}>
                    <Text
                      style={[
                        globalStyles.ttHovesMedium16,
                        { color: colors['lightTheme'].primaryTextBlack },
                      ]}
                    >
                      {orderItem?.orderMetaData?.refOrderNumber ||
                        Strings.NOT_AVAILABLE}
                    </Text>
                    <Text
                      style={[
                        globalStyles.ttHovesMedium12,
                        globalStyles.lineHeight16,
                        { color: colors['lightTheme'].textSecondary },
                      ]}
                    >
                      {isShowCustomerName
                        ? startCase(
                            camelCase(
                              orderItem?.customerFirmName ||
                                orderItem?.customerName ||
                                ''
                            )
                          )
                        : importSource.text}
                    </Text>
                  </View>
                  <Text
                    style={[
                      globalStyles.pH8,
                      globalStyles.pV2,
                      globalStyles.borderRd4,
                      globalStyles.flexWrap,
                      globalStyles.ttHovesMedium12,
                      {
                        maxWidth: SCREEN_WIDTH * 0.3,
                        color: orderStyle.text,
                        backgroundColor: !isEmpty(orderItem?.status)
                          ? orderStyle.backgroundColor
                          : 'tranparent',
                        position: 'absolute',
                        right: 0,
                        top: 14,
                      },
                    ]}
                  >
                    {getOrderStatus(orderItem?.status)}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </>
      }
      secondSection={
        <>
          <Divider
            style={{
              height: 1,
              backgroundColor: colors['lightTheme'].background,
              marginHorizontal: 0,
            }}
          />
          <View style={[globalStyles.flexRowAlCenterJcSpaceBetn, lastSection]}>
            <HeaderWithSub
              headerFontStyle={
                isZonoDigital
                  ? globalStyles.ttHovesMedium12
                  : globalStyles.poppinMedium12
              }
              subFontStyle={
                isZonoDigital
                  ? globalStyles.ttHovesMedium14
                  : globalStyles.poppinMedium16
              }
              header={Strings.ORDERED_DATE}
              sub={
                moment(orderItem?.documentDate).format('MMM DD, YYYY') ?? '-'
              }
              alignContents="flex-start"
            />
            <HeaderWithSub
              headerFontStyle={
                isZonoDigital
                  ? globalStyles.ttHovesMedium12
                  : globalStyles.poppinMedium12
              }
              subFontStyle={
                isZonoDigital
                  ? globalStyles.ttHovesMedium14
                  : globalStyles.poppinMedium16
              }
              header={Strings.SKU_COUNT}
              sub={orderItem?.skucount?.toString()}
              alignContents="flex-start"
            />
            <HeaderWithSub
              headerFontStyle={
                isZonoDigital
                  ? globalStyles.ttHovesMedium12
                  : globalStyles.poppinMedium12
              }
              subFontStyle={
                isZonoDigital
                  ? globalStyles.ttHovesMedium14
                  : globalStyles.poppinMedium16
              }
              header={Strings.ORDER_AMOUNT}
              sub={getCalculatedAmount(orderItem?.totalWithTax || '0')}
              alignContents="flex-start"
            />
          </View>
        </>
      }
    />
  );
};

export const LatestOrderCard = React.memo(LatestOrderCardView);
