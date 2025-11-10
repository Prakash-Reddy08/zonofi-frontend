import React, { useEffect } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { ActivityIndicator, Divider } from 'react-native-paper';
import {
  Invoice,
  getAllSelectedItems,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { colors, globalStyles } from '../../styles';
import { ACTUAL_WIDTH } from '../../constants';
import moment from 'moment';
import { getCalculatedAmount } from '@zonofi/common';
import {
  HeaderWithSub,
  ThreeVerticalSectionsCard,
} from '../../bottom-navigation-stack';
import { SVGS } from '../../assets';
import { Tag, Text } from '../../common';
import { camelCase, isEmpty, startCase } from 'lodash';
import Icon from 'react-native-easy-icon';
import { Strings } from '../../locales';
import { useDownloadFile } from '../../hooks';

interface InvoiceInfoCardProps {
  item: Invoice;
  isShowCustomerName?: boolean;
  screen?: string;
  onPaymentInvoicePress?: (item: Invoice) => void;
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
      text: Strings.ALL_PAYMENTS,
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
      onClose: () => {},
      onSuccess: () => {},
    });

  useEffect(() => {
    if (item?.docNumber) {
      checkFileExists(item?.docNumber);
    }
  }, [item?.docNumber]);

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

  const getCustomerNameText = () => {
    if (isShowCustomerName) {
      return startCase(camelCase(item.customerName || ''));
    }
    return screen === 'Daybook'
      ? `${Strings.INVOICED_FOR} ${item.customerName || ''}`
      : '';
  };

  const InvoiceInfoCardData = () => {
    return (
      <ThreeVerticalSectionsCard
        onPress={onInfoCardPress}
        containerStyles={[
          globalStyles.flex1,
          globalStyles.pH16,
          globalStyles.borderRd12,
          globalStyles.mV6,
          globalStyles.pV19,
        ]}
        disabled={screen === 'payment' || screen === 'preview'}
        firstSection={
          <>
            <View
              style={[
                { backgroundColor: colors['lightTheme'].secondary },
                globalStyles.flexRowAlCenterJcSpaceBetn,
              ]}
            >
              <View style={[globalStyles.gap12, globalStyles.flexRowAlCenter]}>
                {screen === 'payment' &&
                  (isSelected ? (
                    <SVGS.SquareSelected />
                  ) : (
                    <SVGS.SquareUnselected />
                  ))}
                {getInvoiceIcon(item?.invoiceStatus)}
                <View>
                  <Text
                    style={[
                      globalStyles.ttHovesMedium16,
                      globalStyles.flexWrap,
                      {
                        color: colors['lightTheme'].primaryTextBlack,
                        maxWidth: ACTUAL_WIDTH * 0.6,
                      },
                    ]}
                  >
                    {item?.docNumber || '-'}
                  </Text>
                  {!isEmpty(getCustomerNameText()) && (
                    <Text
                      style={[
                        globalStyles.ttHovesMedium12,
                        globalStyles.flexWrap,
                        {
                          color: colors['lightTheme'].textSecondary,
                          maxWidth: ACTUAL_WIDTH * 0.6,
                        },
                      ]}
                    >
                      {getCustomerNameText()}
                    </Text>
                  )}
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
                      style={[globalStyles.mL12]}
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
                        style={globalStyles.mL10}
                      />
                    </TouchableOpacity>
                  ))}
                {needDelete &&
                  (onDeleteLoading ? (
                    <ActivityIndicator
                      size={'small'}
                      color={colors['lightTheme'].red70Opacity}
                      style={[globalStyles.mL15]}
                    />
                  ) : (
                    <TouchableOpacity
                      onPress={() => onDeletePress?.(item)}
                      hitSlop={globalStyles.hitSlopStyle}
                      activeOpacity={0.7}
                      style={[globalStyles.mL12, { marginTop: -2 }]}
                    >
                      <SVGS.Delete />
                    </TouchableOpacity>
                  ))}
              </View>
            </View>
            <Divider
              style={[
                globalStyles.mT18,
                {
                  height: 1.5,
                  backgroundColor: colors['lightTheme'].background,
                },
              ]}
            />
          </>
        }
        secondSection={
          <View
            style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.pT16]}
          >
            <HeaderWithSub
              header={Strings.INVOICE_AMOUNT}
              sub={getCalculatedAmount(item?.invoiceAmount, true)}
            />
            <HeaderWithSub
              header={Strings.DUE_DATE}
              sub={moment(item?.dueDate).format('MMM D, YYYY')}
            />
            <HeaderWithSub
              header={Strings.OUTSTANDING_AMOUNT}
              sub={getCalculatedAmount(
                (item?.invoiceAmount || 0) - (item?.paidAmount || 0),
                true
              )}
            />
          </View>
        }
      />
    );
  };

  return screen === 'payment' ? (
    <TouchableOpacity
      onPress={() => onPaymentInvoicePress?.(item)}
      activeOpacity={0.7}
    >
      <InvoiceInfoCardData />
    </TouchableOpacity>
  ) : (
    <InvoiceInfoCardData />
  );
};
