import React from 'react';
import { Text, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { HeaderWithSub } from './header-with-sub';
import { Strings } from '../constants';
import { ThreeVerticalSectionsCard } from './three-vertical-sections-card';
import { PoFile } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import {
  FileTypeEnum,
  getFormattedAmount,
  getImportSource,
  getOrderStatus,
} from '../helpers';
import Icon from 'react-native-easy-icon';
import { ImportSourceEnum, OrderStatus } from '../types';
import { DownloadButton } from '../common';

interface TrackPOCardProps {
  onPress?: (id: string) => void;
  item?: PoFile;
  showDownloadButton?: boolean;
  onDownloadPress?: () => void;
  isLoading?: boolean;
}

const ICON_SIZE = 12;

export const TrackPOCard: React.FC<TrackPOCardProps> = ({
  onPress,
  item,
  onDownloadPress,
  showDownloadButton = true,
  isLoading = false,
}) => {
  const poNumber = item.number
    ? `PO ${item.number}`
    : item.importSource === ImportSourceEnum.MANUAL
    ? Strings.MANUAL_ORDER_TYPE
    : Strings.NOT_AVAILABLE;

  const importSource = getImportSource(item?.importSource, FileTypeEnum.ORDER);

  const showDownload =
    showDownloadButton && item?.orderState === OrderStatus.BILLED;

  return (
    <ThreeVerticalSectionsCard
      onPress={() => onPress(item?.id)}
      firstSection={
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
                moment(item.uploadedDate).format('DD/MM/YYYY')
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
              {poNumber}
            </Text>
          </View>
          <HeaderWithSub
            header={Strings.SKU_COUNT}
            sub={item.skuCount?.toString()}
            alignContents="flex-end"
            isLoading={isLoading}
          />
        </View>
      }
      secondSection={
        <View
          style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mT12]}
        >
          <HeaderWithSub
            header={Strings.INVOICE_QTY}
            sub={item.invoice.totalQty.toString()}
            isLoading={isLoading}
          />
          <HeaderWithSub
            header={Strings.INV_AMT_LABEL}
            sub={getFormattedAmount(Number(item.invoice?.totalAmount))}
            alignContents="center"
            isAmount={true}
            isLoading={isLoading}
          />
          <HeaderWithSub
            header={Strings.ORDER_AMOUNT}
            sub={getFormattedAmount(Math.round(Number(item.totalWithTax)))}
            alignContents="flex-end"
            isAmount={true}
            isLoading={isLoading}
          />
        </View>
      }
      thirdSection={
        <View
          style={[globalStyles.mT12, globalStyles.flexRowAlCenterJcSpaceBetn]}
        >
          <View style={[globalStyles.flexRowAlCenter, globalStyles.mT4]}>
            <Icon
              size={ICON_SIZE}
              type="font-awesome"
              name="circle"
              color={importSource.color}
              style={[globalStyles.mR4, globalStyles.mB2]}
            />
            <Text
              style={[
                globalStyles.poppinMedium14,
                {
                  color: importSource.color,
                },
              ]}
            >
              {importSource.text}
            </Text>
            <Icon
              size={ICON_SIZE}
              type="font-awesome"
              name="circle"
              color={colors['lightTheme'].persianIndigo}
              style={[globalStyles.mR4, globalStyles.mL12, globalStyles.mB2]}
            />
            <Text
              style={[
                globalStyles.poppinMedium14,
                { color: colors['lightTheme'].persianIndigo },
              ]}
            >
              {getOrderStatus(item?.orderState)}
            </Text>
          </View>
          {showDownload && <DownloadButton onPressDownload={onDownloadPress} />}
        </View>
      }
    />
  );
};
