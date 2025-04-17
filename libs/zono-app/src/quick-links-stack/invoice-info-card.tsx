import React, { useEffect } from 'react';
import { View } from 'react-native';
import { ActivityIndicator, Divider } from 'react-native-paper';
import {
  Invoice,
  getAllSelectedItems,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { colors, globalStyles } from '../styles';
import { ACTUAL_WIDTH, Strings } from '../constants';
import moment from 'moment';
import { getFormattedAmount } from '@zonofi/common';
import {
  HeaderWithSub,
  ThreeVerticalSectionsCard,
} from '../bottom-navigation-stack';
import { SVGS } from '../assets';
import { Tag, Text } from '../common';
import { camelCase, startCase } from 'lodash';
import Icon from 'react-native-easy-icon';
import { TouchableOpacity } from 'react-native';
import { useDownloadFile } from '../hooks';
import ReactNativeBlobUtil from 'react-native-blob-util';

interface InvoiceInfoCardProps {
  item: Invoice;
  isShowCustomerName?: boolean;
  screen?: string;
  onPaymentInvoicePress?: (item: Invoice) => void;
  requiredThirdSection?: React.ReactNode;
  onInfoCardPress?: () => void;
  needDownload?: boolean;
  sellerWorkspaceId?: string;
  needDelete?: boolean;
  onDeleteLoading?: boolean;
  onDeletePress?: (item: Invoice) => void;
}

export const InvoiceInfoCard: React.FC<InvoiceInfoCardProps> = ({
  item,
  isShowCustomerName,
  screen = '',
  onPaymentInvoicePress,
  requiredThirdSection,
  onInfoCardPress,
  needDownload = false,
  sellerWorkspaceId = '',
  needDelete = false,
  onDeleteLoading = false,
  onDeletePress,
}) => {
  const allSelectedItems = useAppSelector(getAllSelectedItems);
  const isSelected = allSelectedItems.some(
    (selectedItem) => selectedItem.id === item.id
  );

  const invoiceStatus = {
    PD: {
      color: colors['lightTheme'].limeGreen,
      text: Strings.PAID,
      background: colors['lightTheme'].roseQuartz,
    },
    PP: {
      color: colors['lightTheme'].tangerine,
      text: Strings.PARTIALLY_PAID,
      background: colors['lightTheme'].tangerineOpacity10,
    },
    P: {
      color: colors['lightTheme'].goldenBrown,
      text: Strings.PENDING,
      background: colors['lightTheme'].buttercream,
    },
    UD: {
      color: colors['lightTheme'].tangerine,
      text: Strings.UNPAID,
      background: colors['lightTheme'].tangerineOpacity10,
    },
    OD: {
      color: colors['lightTheme'].cherryRed,
      text: Strings.OVERDUE,
      background: colors['lightTheme'].cherryRedOpacity10,
    },
    C: {
      color: colors['lightTheme'].cherryRed,
      text: Strings.CANCELLED,
      background: colors['lightTheme'].cherryRedOpacity10,
    },
    '': {
      color: colors['lightTheme'].limeGreen,
      text: 'All Payments',
      background: colors['lightTheme'].roseQuartz,
    },
  };

  const getInvoiceIcon = (status: string) => {
    if (invoiceStatus[status]?.text === Strings.PAID)
      return <SVGS.InvoiceCleared />;
    if (invoiceStatus[status]?.text === Strings.PENDING)
      return <SVGS.InvoicePending />;

    return <SVGS.LatestInvoice />;
  };

  const { checkFileExists, downloadFile, isFileExists, isLoading } =
    useDownloadFile({
      downloadFormat: 'csv',
      saveFilePath: ReactNativeBlobUtil.fs.dirs.DownloadDir,
      onClose: () => {},
      onSuccess: () => {},
    });

  useEffect(() => {
    checkFileExists(item.docNumber);
  }, [item.docNumber]);

  const onDownloadPress = () => {
    downloadFile({
      url: `invoiceservice/invoices/download/${sellerWorkspaceId}?sellerWorkspaceId=${sellerWorkspaceId}`,
      filename: item.docNumber,
      method: 'POST',
      body: {
        invoiceIds: [item.id],
        downloadType: 'AIOCD',
        downloadFormat: 'text/csv',
        includeHeaders: true,
        includePayment: true,
        startDate: '',
        endDate: '',
      },
    });
  };

  const InvoiceInfoCardData = () => {
    return (
      <ThreeVerticalSectionsCard
        onPress={onInfoCardPress}
        containerStyles={[globalStyles.flex1, globalStyles.mV5]}
        disabled={screen === 'payment' || screen === 'preview'}
        firstSection={
          <>
            <View
              style={[
                {
                  backgroundColor: colors['lightTheme'].secondary,
                },
                globalStyles.flexRowAlCenterJcSpaceBetn,
              ]}
            >
              <View style={[globalStyles.gap12, globalStyles.flexRow]}>
                {getInvoiceIcon(item?.invoiceStatus)}
                <View>
                  <Text
                    style={[
                      globalStyles.ttHovesMedium16,
                      {
                        color: colors['lightTheme'].primaryTextBlack,
                        maxWidth: ACTUAL_WIDTH * 0.6,
                      },
                    ]}
                  >
                    {item?.docNumber || ''}
                  </Text>
                  <Text
                    style={[
                      globalStyles.ttHovesMedium12,
                      {
                        color: colors['lightTheme'].textSecondary,
                      },
                    ]}
                  >
                    {isShowCustomerName
                      ? startCase(camelCase(item.customerName || ''))
                      : screen === 'Daybook'
                      ? `${Strings.INVOICED_FOR} ${item.customerName || ''}`
                      : Strings.INVOICE_NUMBER}
                  </Text>
                </View>
              </View>

              <View style={[globalStyles.flexRowAlCenter]}>
                <Tag
                  text={invoiceStatus[item?.invoiceStatus]?.text}
                  backgroundColor={
                    invoiceStatus[item?.invoiceStatus]?.background
                  }
                  textColor={invoiceStatus[item?.invoiceStatus]?.color}
                  containerStyle={[globalStyles.pH8, globalStyles.borderRd4]}
                  font={[globalStyles.ttHovesMedium12]}
                />
                {needDownload &&
                  (isLoading ? (
                    <ActivityIndicator
                      size={'small'}
                      color={colors['lightTheme'].black}
                      style={{ marginLeft: 12 }}
                    />
                  ) : (
                    <TouchableOpacity
                      onPress={() => onDownloadPress?.()}
                      hitSlop={globalStyles.hitSlopStyle}
                      activeOpacity={0.7}
                    >
                      <Icon
                        type="feather"
                        name={isFileExists ? 'eye' : 'download'}
                        size={20}
                        color={colors['lightTheme'].black}
                        style={{ marginStart: 10 }}
                      />
                    </TouchableOpacity>
                  ))}
                {needDelete &&
                  (onDeleteLoading ? (
                    <ActivityIndicator
                      size={'small'}
                      color={colors['lightTheme'].red70Opacity}
                      style={{ marginLeft: 15 }}
                    />
                  ) : (
                    <TouchableOpacity
                      onPress={() => onDeletePress?.(item)}
                      hitSlop={globalStyles.hitSlopStyle}
                      activeOpacity={0.7}
                      style={{ marginLeft: 12, marginTop: -2 }}
                    >
                      <SVGS.Delete />
                    </TouchableOpacity>
                  ))}
              </View>
            </View>
            <Divider
              style={{
                height: 1,
                backgroundColor: colors['lightTheme'].background,
                marginTop: 16,
              }}
            />
          </>
        }
        secondSection={
          <View
            style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.pT16]}
          >
            <HeaderWithSub
              header={Strings.INVOICE_AMOUNT}
              sub={getFormattedAmount(item?.invoiceAmount)}
              containerStyle={globalStyles.flex1}
            />
            <HeaderWithSub
              header={Strings.INVOICE_DATE}
              sub={moment(item?.invoiceDate).format('MMM D, YYYY')}
              containerStyle={globalStyles.flex1}
            />
            <HeaderWithSub
              header={Strings.DUE_DATE}
              sub={moment(item?.dueDate).format('MMM D, YYYY')}
              containerStyle={globalStyles.flex1}
            />
          </View>
        }
        thirdSection={
          requiredThirdSection ? (
            requiredThirdSection
          ) : (
            <View
              style={[
                globalStyles.flexRowAlCenterJcSpaceBetn,
                globalStyles.pT16,
              ]}
            >
              <HeaderWithSub
                header={Strings.AMOUNT_PAID}
                sub={getFormattedAmount(item?.paidAmount)}
                subColor={colors['lightTheme'].limeGreen}
                containerStyle={globalStyles.flex1}
              />
              <HeaderWithSub
                header={Strings.BALANCE_AMOUNT}
                sub={getFormattedAmount(
                  (item?.invoiceAmount || 0) - (item?.paidAmount || 0)
                )}
                subColor={colors['lightTheme'].orange}
                containerStyle={globalStyles.flex1}
              />
              <HeaderWithSub
                header={Strings.PAYMENT_ID}
                sub={item?.payments?.[0]?.paymentRefCode || '-'}
                containerStyle={globalStyles.flex1}
              />
            </View>
          )
        }
      />
    );
  };

  return screen === 'payment' ? (
    <TouchableOpacity
      onPress={() => onPaymentInvoicePress?.(item)}
      activeOpacity={0.7}
      style={[
        globalStyles.borderRd8,
        globalStyles.mV4,
        globalStyles.flexRow,
        globalStyles.borderWidth2,
        {
          backgroundColor: colors['lightTheme'].secondary,
          borderColor: isSelected
            ? colors['lightTheme'].brandiesBlue
            : colors['lightTheme'].secondary,
        },
      ]}
    >
      <Icon
        type={'material-community'}
        name={isSelected ? 'checkbox-marked' : 'checkbox-blank-outline'}
        color={
          isSelected
            ? colors['lightTheme'].brandiesBlue
            : colors['lightTheme'].textSecondaryGRey
        }
        size={16}
        style={[globalStyles.mT32, globalStyles.pL12]}
      />
      <InvoiceInfoCardData />
    </TouchableOpacity>
  ) : (
    <InvoiceInfoCardData />
  );
};
