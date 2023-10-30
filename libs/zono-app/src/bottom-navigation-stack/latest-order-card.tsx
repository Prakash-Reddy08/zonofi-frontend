import React from 'react';
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { HeaderWithSub } from './header-with-sub';
import { Strings } from '../constants';
import { ThreeVerticalSectionsCard } from './three-vertical-sections-card';
import moment from 'moment';
import _ from 'lodash';
import { OrderData, OrderResponse } from '@zonofi/seller-rtk-store';
import {
  FileTypeEnum,
  getFormattedAmount,
  getImportSource,
  getOrderStatus,
} from '../helpers';
import { DownloadButton } from '../common';
import { OrderStatus } from '../types';

interface LatestOrderCardProps {
  orderItem?: OrderData;
  latestOrderItem?: OrderResponse;
  isLatest: boolean;
  onPress?: (id: number) => void;
  onLatestPress?: () => void;
  isLoading?: boolean;
  onDownloadPress?: () => void;
  showDownloadButton?: boolean;
}

const ICON_SIZE = 8;
const LatestOrderCardView: React.FC<LatestOrderCardProps> = ({
  orderItem,
  latestOrderItem,
  isLatest = true,
  onPress,
  onLatestPress,
  isLoading = false,
  onDownloadPress,
  showDownloadButton = true,
}) => {
  const importSource = getImportSource(
    orderItem?.poFile?.importSource,
    FileTypeEnum.ORDER
  );

  const showDownload =
    latestOrderItem?.status === OrderStatus.BILLED ||
    orderItem?.status === OrderStatus.BILLED;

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
      onPress={() => onPress(isLatest ? latestOrderItem?.id : orderItem?.id)}
      firstSection={
        <>
          {isLatest && (
            <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
              <Text
                style={[
                  globalStyles.poppinBlack16,
                  {
                    color: colors['lightTheme'].black,
                  },
                ]}
              >
                {Strings.LATEST_ORDER}
              </Text>
              <TouchableOpacity
                onPress={onLatestPress}
                style={[globalStyles.flexRowAlCenterJcCenter]}
              >
                <Text
                  style={[
                    globalStyles.poppinSemiBold12,
                    {
                      color: colors['lightTheme'].brandiesBlue,
                    },
                  ]}
                >
                  {Strings.VIEW_ALL_ORDERS}
                </Text>
                <Icon
                  type="antdesign"
                  name="right"
                  color={colors['lightTheme'].brandiesBlue}
                  size={ICON_SIZE}
                  style={[globalStyles.mL4]}
                />
              </TouchableOpacity>
            </View>
          )}
          <View
            style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mT12]}
          >
            <View>
              <Text
                style={[
                  globalStyles.poppinMedium12,
                  {
                    color: colors['lightTheme'].textSecondary,
                  },
                ]}
              >
                {Strings.ORDER_DATE_X.replace(
                  'X',
                  isLatest
                    ? moment(latestOrderItem?.documentDate).format('DD/MM/YYYY')
                    : moment(orderItem?.createdAt).format('DD/MM/YYYY')
                )}
              </Text>
              <Text
                style={[
                  globalStyles.mT2,
                  globalStyles.poppinSemiBold16,
                  {
                    color: colors['lightTheme'].crayolaBlue,
                  },
                ]}
              >
                {isLatest
                  ? latestOrderItem?.refOrderNumber
                  : orderItem?.orderMetaData?.refOrderNumber ||
                    Strings.NOT_AVAILABLE}
              </Text>
            </View>
            <HeaderWithSub
              header={Strings.PO_NUMBER}
              sub={
                !_.isEmpty(orderItem?.poFile)
                  ? orderItem?.poFile.poNumber
                    ? orderItem?.poFile.poNumber
                    : '-'
                  : '-'
              }
              alignContents="flex-end"
            />
          </View>
        </>
      }
      secondSection={
        <View
          style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mT12]}
        >
          <HeaderWithSub
            header={Strings.ERP_NUMBER}
            sub={orderItem?.erpOrderNumber?.toString() ?? '-'}
            alignContents="flex-start"
          />
          <HeaderWithSub
            header={Strings.SKU_COUNT}
            sub={
              isLatest
                ? latestOrderItem?.lineCount?.total.toString()
                : orderItem?.skucount?.toString()
            }
            alignContents="center"
          />
          <HeaderWithSub
            header={Strings.ORDER_AMOUNT}
            sub={
              isLatest
                ? getFormattedAmount(parseFloat(latestOrderItem?.totalWithTax))
                : getFormattedAmount(parseFloat(orderItem?.totalWithTax))
            }
            alignContents="flex-end"
            isAmount={true}
          />
        </View>
      }
      thirdSection={
        <View
          style={[globalStyles.mT16, globalStyles.flexRowAlCenterJcSpaceBetn]}
        >
          <View style={[globalStyles.flexRowAlCenter]}>
            <Icon
              size={ICON_SIZE}
              type="font-awesome"
              name="circle"
              color={importSource.color}
              style={globalStyles.mR4}
            />
            <Text
              style={[
                globalStyles.poppinMedium14,
                {
                  color: importSource.color,
                },
                globalStyles.mT2,
              ]}
            >
              {importSource.text}
            </Text>
            <Icon
              size={ICON_SIZE}
              type="font-awesome"
              name="circle"
              color={colors['lightTheme'].persianIndigo}
              style={[globalStyles.mR4, globalStyles.mL12]}
            />
            <Text
              style={[
                globalStyles.poppinMedium14,
                globalStyles.mT2,
                { color: colors['lightTheme'].persianIndigo },
              ]}
            >
              {getOrderStatus(
                isLatest ? latestOrderItem?.status : orderItem?.status
              )}
            </Text>
          </View>
          {showDownload && showDownloadButton && (
            <DownloadButton onPressDownload={onDownloadPress} />
          )}
        </View>
      }
    />
  );
};

export const LatestOrderCard = React.memo(LatestOrderCardView);
