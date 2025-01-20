import { getCalculatedAmount } from '@zonofi/common';
import {
  OrderData,
  OrderImportSourceEnum,
  TrackEventType,
} from '@zonofi/seller-rtk-store';
import { camelCase, isEmpty, startCase } from 'lodash';
import moment from 'moment';
import React from 'react';
import {
  ActivityIndicator,
  StyleProp,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { SVGS } from '../assets';
import { getOrderSvg, Text, TouchableEvent } from '../common';
import { ACTUAL_WIDTH, Strings } from '../constants';
import {
  FileTypeEnum,
  getImportSource,
  getOrderStatus,
  getOrderStyle,
} from '../helpers';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { OrderTagChip } from '../order-stack';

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

      <TouchableEvent
        activeOpacity={0.8}
        eventType={TrackEventType.CLICKS_ON_ORDER_DETAILS}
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
      </TouchableEvent>
    </View>
  );
};

export const LatestOrderCard = React.memo(LatestOrderCardView);
