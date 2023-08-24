import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { HeaderWithSub } from './header-with-sub';
import { Strings } from '../constants';
import { ThreeVerticalSectionsCard } from './three-vertical-sections-card';
import { OrderData } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import _ from 'lodash';
import { OrderStatusEnum } from '../types';
import { FileTypeEnum, getImportSource } from '../helpers';

interface LatestOrderCardProps {
  orderItem: OrderData;
  isLatest: boolean;
  onPress?: () => void;
}

const ICON_SIZE = 12;
export const LatestOrderCard: React.FC<LatestOrderCardProps> = ({
  orderItem,
  isLatest = true,
  onPress,
}) => {
  const getOrderStatus = (status: string) => {
    switch (status?.toUpperCase()) {
      case OrderStatusEnum.SUBMITTEDBYCUSTOMER:
        return Strings.SUBMITTED;
      case OrderStatusEnum.APPROVED:
        return Strings.APPROVED_BY_CFA;
      default:
        return status;
    }
  };

  const importSource = getImportSource(
    orderItem?.poFile?.importSource,
    FileTypeEnum.ORDER
  );

  return (
    <ThreeVerticalSectionsCard
      onPress={onPress}
      firstSection={
        <>
          {isLatest && (
            <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
              <Text
                style={[
                  globalStyles.poppinBold16,
                  {
                    color: colors['lightTheme'].textPrimary,
                  },
                ]}
              >
                {Strings.LATEST_ORDER}
              </Text>
              <TouchableOpacity style={[globalStyles.flexRowAlCenterJcCenter]}>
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
                  moment(orderItem?.createdAt).format('DD/MM/YYYY')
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
                {orderItem?.orderMetaData?.refOrderNumber ||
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
            />
          </View>
        </>
      }
      secondSection={
        <View
          style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mT12]}
        >
          <HeaderWithSub
            header={Strings.INVOICE_NUMBER}
            sub={
              orderItem?.invoice?.invoiceLines?.[0]?.invoiceNumber?.toString() ??
              '-'
            }
            subPositionEnd={false}
          />
          <HeaderWithSub
            header={Strings.SKU_COUNT}
            sub={orderItem?.skucount?.toString()}
            subPositionEnd={false}
          />
          <HeaderWithSub
            header={Strings.ORDER_AMOUNT}
            sub={Math.round(Number(orderItem?.totalWithTax))?.toString()}
          />
        </View>
      }
      thirdSection={
        <View
          style={[globalStyles.mT12, globalStyles.flexRowAlCenterJcSpaceBetn]}
        >
          <View style={[globalStyles.flexRowAlCenter]}>
            <Text
              style={[
                globalStyles.poppinMedium14,
                {
                  color: importSource.color,
                },
              ]}
            >
              <Icon
                size={ICON_SIZE}
                type="font-awesome"
                name="circle"
                color={importSource.color}
                style={globalStyles.mR4}
              />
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
                { color: colors['lightTheme'].persianIndigo },
              ]}
            >
              {getOrderStatus(orderItem?.status)}
            </Text>
          </View>
        </View>
      }
    />
  );
};
