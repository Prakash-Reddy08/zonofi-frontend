import { SCREEN_WIDTH } from '@gorhom/bottom-sheet';
import { getCalculatedAmount } from '@zonofi/common';
import { OrderData, OrderImportSourceEnum } from '@zonofi/seller-rtk-store';
import { camelCase, isEmpty, startCase } from 'lodash';
import moment from 'moment';
import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleProp,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { Divider } from 'react-native-paper';
import UltimateConfig from 'react-native-ultimate-config';
import { SVGS } from '../assets';
import { getOrderSvg, Text } from '../common';
import { ACTUAL_WIDTH, Strings } from '../constants';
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
import Icon from 'react-native-easy-icon';
import { OrderTagChip } from '../order-stack';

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
  isSelectable?: boolean;
  selectedIds?: string[];
}

const ICON_SIZE = 15;
const TAGS_SHOW_COUNT = 3;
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
  isSelectable = false,
  selectedIds = [],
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
  const orderLineText = React.useMemo(() => {
    const orderDate = moment(orderItem?.documentDate).format('Do MMM');
    let temp = '';
    if (orderItem?.documentDate) {
      temp += orderDate + ' • ';
    }
    if (orderItem?.orderMetaData?.refOrderNumber) {
      temp += orderItem?.orderMetaData?.refOrderNumber + ' • ';
    }

    temp +=
      Strings.X_SKUS.replace('X', orderItem?.skucount?.toString() || '0') +
      ' • ';
    temp += getCalculatedAmount(orderItem?.totalWithTax || '0');

    return temp;
  }, [orderItem]);
  const extraTagsCount = orderItem?.tags.length - 3;

  const isSelected = selectedIds?.includes(String(orderItem?.id));
  const leftIcon = isSelectable ? (
    <Icon
      type={'material-community'}
      name={isSelected ? 'checkbox-marked' : 'checkbox-blank-outline'}
      color={
        isSelected
          ? colors['lightTheme'].black
          : colors['lightTheme'].textSecondaryGRey
      }
      size={20}
      style={[]}
    />
  ) : (
    <View
      style={[globalStyles.alignSelfFlexStart, !isLatest && globalStyles.mB4]}
    >
      <View>
        <SVGS.LatestOrder />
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
    </View>
  );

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
    // <ThreeVerticalSectionsCard
    //   containerStyles={containerStyles}
    //   showShadow={true}
    //   onPress={() =>
    //     onPress(
    //       orderItem?.poFile?.importSource !== OrderImportSourceEnum.MANUAL
    //         ? orderItem?.poFile?.id
    //         : String(orderItem?.id),
    //       orderItem?.customerId
    //     )
    //   }
    //   isShowDefaultContainerStyle={!isLatest}
    //   firstSection={
    //     <>

    //       <View
    //         style={[
    //           globalStyles.flexRowAlCenterJcSpaceBetn,
    //           !isLatest && globalStyles.mB4,
    //           svgPadding,
    //         ]}
    //       >
    //         <View style={[globalStyles.flexRow, globalStyles.gap12]}>
    //           <View style={[globalStyles.flexColumn, svgTopPadding]}>
    //             <View style={[isLatest ? globalStyles.pT1 : globalStyles.pT4]}>
    //               <SVGS.LatestOrder />
    //             </View>
    //             <View
    //               style={[
    //                 {
    //                   position: 'absolute',
    //                   bottom: 0,
    //                   right: 0,
    //                   backgroundColor: colors['lightTheme'].white,
    //                   width: 18,
    //                   height: 18,
    //                 },
    //                 globalStyles.flexRowAlCenterJcCenter,
    //                 globalStyles.borderRd4,
    //               ]}
    //             >
    //               {getOrderSvg(importSource?.text)}
    //             </View>
    //           </View>
    //           <View style={[globalStyles.flex1]}>
    //             <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
    //               <View style={[globalStyles.mT3]}>
    //                 <Text
    //                   style={[
    //                     globalStyles.ttHovesMedium16,
    //                     { color: colors['lightTheme'].primaryTextBlack },
    //                   ]}
    //                 >
    //                   {orderItem?.orderMetaData?.refOrderNumber ||
    //                     Strings.NOT_AVAILABLE}
    //                 </Text>
    //                 <Text
    //                   style={[
    //                     globalStyles.ttHovesMedium12,
    //                     globalStyles.lineHeight16,
    //                     { color: colors['lightTheme'].textSecondary },
    //                   ]}
    //                 >
    //                   {isShowCustomerName
    //                     ? startCase(
    //                         camelCase(
    //                           orderItem?.customerFirmName ||
    //                             orderItem?.customerName ||
    //                             ''
    //                         )
    //                       )
    //                     : importSource.text}
    //                 </Text>
    //               </View>
    //               <Text
    //                 style={[
    //                   globalStyles.pH8,
    //                   globalStyles.pV2,
    //                   globalStyles.borderRd4,
    //                   globalStyles.flexWrap,
    //                   globalStyles.ttHovesMedium12,
    //                   {
    //                     maxWidth: SCREEN_WIDTH * 0.3,
    //                     color: orderStyle.text,
    //                     backgroundColor: !isEmpty(orderItem?.status)
    //                       ? orderStyle.backgroundColor
    //                       : 'tranparent',
    //                     position: 'absolute',
    //                     right: 0,
    //                     top: 14,
    //                   },
    //                 ]}
    //               >
    //                 {getOrderStatus(orderItem?.status)}
    //               </Text>
    //             </View>
    //           </View>
    //         </View>
    //       </View>
    //     </>
    //   }
    //   secondSection={
    //     <>
    //       <Divider
    //         style={{
    //           height: 1,
    //           backgroundColor: colors['lightTheme'].background,
    //           marginHorizontal: 0,
    //         }}
    //       />
    //       <View style={[globalStyles.flexRowAlCenterJcSpaceBetn, lastSection]}>
    //         <HeaderWithSub
    //           headerFontStyle={
    //             isZonoDigital
    //               ? globalStyles.ttHovesMedium12
    //               : globalStyles.ttHovesMedium12
    //           }
    //           subFontStyle={
    //             isZonoDigital
    //               ? globalStyles.ttHovesMedium14
    //               : globalStyles.ttHovesMedium16
    //           }
    //           header={Strings.ORDERED_DATE}
    //           sub={
    //             moment(orderItem?.documentDate).format('MMM DD, YYYY') ?? '-'
    //           }
    //           alignContents="flex-start"
    //         />
    //         <HeaderWithSub
    //           headerFontStyle={
    //             isZonoDigital
    //               ? globalStyles.ttHovesMedium12
    //               : globalStyles.ttHovesMedium12
    //           }
    //           subFontStyle={
    //             isZonoDigital
    //               ? globalStyles.ttHovesMedium14
    //               : globalStyles.ttHovesMedium16
    //           }
    //           header={Strings.SKU_COUNT}
    //           sub={orderItem?.skucount?.toString()}
    //           alignContents="flex-start"
    //         />
    //         <HeaderWithSub
    //           headerFontStyle={
    //             isZonoDigital
    //               ? globalStyles.ttHovesMedium12
    //               : globalStyles.ttHovesMedium12
    //           }
    //           subFontStyle={
    //             isZonoDigital
    //               ? globalStyles.ttHovesMedium14
    //               : globalStyles.ttHovesMedium16
    //           }
    //           header={Strings.ORDER_AMOUNT}
    //           sub={getCalculatedAmount(orderItem?.totalWithTax || '0')}
    //           alignContents="flex-start"
    //         />
    //       </View>
    //     </>
    //   }
    // />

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
                isZonoDigital
                  ? globalStyles.ttHovesDemiBold14
                  : globalStyles.ttHovesDemiBold12,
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

      <Pressable
        onPress={() =>
          onPress(
            !isSelectable &&
              orderItem?.poFile?.importSource !== OrderImportSourceEnum.MANUAL
              ? orderItem?.poFile?.id
              : String(orderItem?.id),
            orderItem?.customerId
          )
        }
        style={[
          globalStyles.flexRowAlCenter,
          globalStyles.p16,
          globalStyles.gap12,
          globalStyles.borderRd12,
          isLatest && { borderTopLeftRadius: 0, borderTopRightRadius: 0 },
          {
            backgroundColor: colors['lightTheme'].white,
          },
          containerStyles,
        ]}
      >
        {leftIcon}
        <View style={[globalStyles.gap8, globalStyles.flex1]}>
          <View style={[globalStyles.flexRow, globalStyles.gap4]}>
            <Text
              numberOfLines={1}
              style={[
                globalStyles.ttHovesMedium16,
                {
                  color: colors['lightTheme'].primaryTextBlack,
                  maxWidth: ACTUAL_WIDTH * 0.6,
                },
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
                    : 'tranparent',
                },
              ]}
            >
              {getOrderStatus(orderItem?.status)}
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
            {orderLineText}
          </Text>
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
              .map((tag) => (
                <OrderTagChip key={tag?.id} tagName={tag.name} />
              ))}
            {extraTagsCount > 0 && (
              <OrderTagChip tagName={`+${extraTagsCount}`} />
            )}
          </View>
        </View>
        <Icon
          type="entypo"
          name="chevron-thin-right"
          size={16}
          color={colors['lightTheme'].midGrey}
        />
      </Pressable>
    </View>
  );
};

export const LatestOrderCard = React.memo(LatestOrderCardView);
