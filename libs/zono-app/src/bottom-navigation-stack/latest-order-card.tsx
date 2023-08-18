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
  const getStatus = (status: string) => {
    switch (status?.toUpperCase()) {
      case 'SUBMITTEDBYCUSTOMER':
        return 'Submitted';
      case 'APPROVED':
        return 'Approved By CFA';
      default:
        return status;
    }
  };

  const getImportSource = (importSource: string) => {
    let text = '';
    let textColor = '';
    switch (importSource?.toUpperCase()) {
      case 'UPLOAD':
        text = 'Upload';
        textColor = colors['lightTheme'].metallicSunburst;
        break;
      case 'MANUAL':
        text = 'Manual';
        textColor = colors['lightTheme'].crayolaBlue;
        break;
      default:
        text = importSource;
        textColor = colors['lightTheme'].crayolaBlue;
    }
    return (
      <Text style={[globalStyles.poppinMedium14, { color: textColor }]}>
        {text}
      </Text>
    );
  };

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
                {orderItem?.orderMetaData?.refOrderNumber || '<Not Available>'}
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
            sub={String(
              orderItem?.invoice?.invoiceLines?.[0]?.invoiceNumber ?? '-'
            )}
            subPositionEnd={false}
          />
          <HeaderWithSub
            header={Strings.SKU_COUNT}
            sub={String(orderItem?.skucount)}
            subPositionEnd={false}
          />
          <HeaderWithSub
            header={Strings.ORDER_AMOUNT}
            sub={String(Math.round(Number(orderItem?.totalWithTax)))}
          />
        </View>
      }
      thirdSection={
        <View
          style={[globalStyles.mT12, globalStyles.flexRowAlCenterJcSpaceBetn]}
        >
          <View style={[globalStyles.flexRow]}>
            {getImportSource(orderItem?.poFile?.importSource)}
            <Text
              style={[
                globalStyles.poppinMedium14,
                { color: colors['lightTheme'].persianIndigo },
                globalStyles.mL12,
              ]}
            >
              {getStatus(orderItem?.status)}
            </Text>
          </View>
        </View>
      }
    />
  );
};
