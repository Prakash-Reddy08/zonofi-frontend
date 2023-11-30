import React from 'react';
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { ThreeVerticalSectionsCard } from './three-vertical-sections-card';
import { HeaderWithSub } from './header-with-sub';
import { Strings } from '../constants';
import { DownloadButton } from '../common';
import {
  Invoice,
  getSelectedPrincipalAccount,
  useAppSelector,
  useDownloadOrderInvoiceMutation,
} from '@zonofi/seller-rtk-store';
import {
  downloadCSVFile,
  getFormattedAmount,
  getInvoiceStatus,
} from '../helpers';

interface LatestInvoiceCardProps {
  invoiceItem?: Invoice;
  isLoading?: boolean;
  onLatestPress?: () => void;
}

const ICON_SIZE = 8;

export const LatestInvoiceCard: React.FC<LatestInvoiceCardProps> = ({
  invoiceItem,
  isLoading,
  onLatestPress,
}) => {
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [downloadInvoice, downloadInvoiceReponse] =
    useDownloadOrderInvoiceMutation();

  const downloadInvoiceFile = () => {
    downloadInvoice({
      workspaceId: selectedPrincipal?.principalWorkspaceId,
      body: {
        invoiceIds: [invoiceItem?.id],
        downloadType: 'IL',
        downloadFormat: 'text/csv',
        startDate: '',
        endDate: '',
      },
    });
  };

  React.useEffect(() => {
    if (downloadInvoiceReponse?.isSuccess && downloadInvoiceReponse?.data) {
      const filename = (invoiceItem?.docNumber || '').replace(/\//g, '_');
      downloadCSVFile(filename, downloadInvoiceReponse?.data);
    }
  }, [downloadInvoiceReponse]);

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
      border={true}
      firstSection={
        <>
          <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
            <Text
              style={[
                globalStyles.poppinBlack16,
                {
                  color: colors['lightTheme'].black,
                },
              ]}
            >
              {Strings.LATEST_INVOICE}
            </Text>
            <TouchableOpacity
              style={[globalStyles.flexRowAlCenterJcCenter]}
              onPress={onLatestPress}
            >
              <Text
                style={[
                  globalStyles.poppinSemiBold12,
                  {
                    color: colors['lightTheme'].brandiesBlue,
                  },
                ]}
              >
                {Strings.VIEW_ALL_INVOICES}
              </Text>
              <Icon
                type="antdesign"
                name="right"
                color={colors['lightTheme'].brandiesBlue}
                size={12}
                style={[globalStyles.mL4]}
              />
            </TouchableOpacity>
          </View>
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
                {Strings.INVOICE_NUMBER}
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
                {invoiceItem?.docNumber}
              </Text>
            </View>
            <HeaderWithSub
              header={Strings.INVOICE_QTY}
              sub={'0'}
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
            header={Strings.ORDER_NUMBER}
            sub={
              invoiceItem?.refOrderNumber?.length
                ? invoiceItem?.refOrderNumber[0]
                : '-'
            }
          />

          <HeaderWithSub
            header={Strings.INVOICE_AMOUNT}
            sub={getFormattedAmount(invoiceItem?.invoiceAmount)}
            alignContents="flex-end"
            isAmount={true}
          />
        </View>
      }
      thirdSection={
        <View
          style={[globalStyles.mT12, globalStyles.flexRowAlCenterJcSpaceBetn]}
        >
          <View style={[globalStyles.flexRowAlCenter]}>
            <Icon
              size={ICON_SIZE}
              type="font-awesome"
              name="circle"
              color={colors['lightTheme'].metallicSunburst}
              style={globalStyles.mR4}
            />
            <Text
              style={[
                globalStyles.poppinMedium14,
                globalStyles.mT2,
                { color: colors['lightTheme'].metallicSunburst },
              ]}
            >
              {getInvoiceStatus(invoiceItem?.status)}
            </Text>
          </View>
          <DownloadButton onPressDownload={downloadInvoiceFile} />
        </View>
      }
    />
  );
};
