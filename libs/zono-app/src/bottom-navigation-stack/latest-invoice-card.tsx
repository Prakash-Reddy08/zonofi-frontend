import React from 'react';
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { ThreeVerticalSectionsCard } from './three-vertical-sections-card';
import { HeaderWithSub } from './header-with-sub';
import { Strings } from '../constants';
import { DownloadButton } from '../common';
import { Invoice } from '@zonofi/seller-rtk-store';
import { getInvoiceStatus, getInvoiceStyle } from '../helpers';
import UltimateConfig from 'react-native-ultimate-config';
import { AppName } from '../types';
import { SVGS } from '../assets';
import moment from 'moment';
import { Divider } from 'react-native-paper';
import { getFormattedAmount } from '@zonofi/common';

interface LatestInvoiceCardProps {
  invoiceItem?: Invoice;
  isLoading?: boolean;
  onLatestPress?: () => void;
  onDownloadPress: () => void;
}

const ICON_SIZE = 15;

export const LatestInvoiceCard: React.FC<LatestInvoiceCardProps> = ({
  invoiceItem,
  isLoading,
  onLatestPress,
  onDownloadPress,
}) => {
  const isZonoDigital = UltimateConfig.APP === AppName.ZONO_DIGITAL;
  const invoiceStyle = getInvoiceStyle(invoiceItem?.status);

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
      showShadow={true}
      isShowDefaultContainerStyle={false}
      containerStyles={[globalStyles.borderRd16]}
      firstSection={
        <>
          <View
            style={[
              globalStyles.flexRowAlCenterJcSpaceBetn,
              globalStyles.pH12,
              globalStyles.pV12,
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
              {Strings.LATEST_INVOICE}
            </Text>
            <TouchableOpacity
              style={[globalStyles.flexRowAlCenterJcCenter]}
              onPress={onLatestPress}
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
          <View
            style={[
              globalStyles.flexRowAlCenterJcSpaceBetn,
              globalStyles.mT12,
              globalStyles.pH18,
              globalStyles.pV8,
              globalStyles.pB18,
            ]}
          >
            <View style={[globalStyles.flexRow, globalStyles.gap12]}>
              <View style={[globalStyles.mT4]}>
                <SVGS.LatestInvoice />
              </View>
              <View>
                <Text
                  style={[
                    globalStyles.ttHovesMedium16,
                    { color: colors['lightTheme'].primaryTextBlack },
                  ]}
                >
                  {invoiceItem?.docNumber
                    ? invoiceItem?.docNumber
                    : Strings.NOT_AVAILABLE}
                </Text>
                <Text
                  style={[
                    globalStyles.ttHovesMedium12,
                    globalStyles.lineHeight24,
                    { color: colors['lightTheme'].textSecondary },
                  ]}
                >
                  {invoiceItem?.createdDate
                    ? moment(invoiceItem?.createdDate).format('MMMM DD, YYYY')
                    : '-'}
                </Text>
              </View>
            </View>
            <Text
              style={[
                globalStyles.ttHovesMedium14,
                globalStyles.mT2,
                globalStyles.pH8,
                globalStyles.pV2,
                globalStyles.borderRd4,
                globalStyles.mB4,
                {
                  color: invoiceStyle.text,
                  backgroundColor: invoiceItem?.status
                    ? invoiceStyle.backgroundColor
                    : 'transparent',
                },
              ]}
            >
              {invoiceItem?.status
                ? getInvoiceStatus(invoiceItem?.status)
                : '-'}
            </Text>
          </View>
        </>
      }
      secondSection={
        <>
          <Divider
            style={{
              height: 1,
              backgroundColor: colors['lightTheme'].background,
              marginHorizontal: 16,
            }}
          />
          <View
            style={[
              globalStyles.flexRowAlCenterJcSpaceBetn,
              globalStyles.pH20,
              globalStyles.pV18,
            ]}
          >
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
              header={Strings.DUE_DATE}
              sub={
                invoiceItem?.dueDate
                  ? moment(invoiceItem?.dueDate)?.format('MMM DD, YYYY')
                  : '-'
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
              header={Strings.INVOICE_AMOUNT}
              sub={getFormattedAmount(invoiceItem?.invoiceAmount)}
              alignContents="center"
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
              header={Strings.ORDER_NUMBER}
              subContainerStyle={[globalStyles.flexWrap, { maxWidth: 90 }]}
              sub={
                invoiceItem?.refOrderNumber?.length
                  ? invoiceItem?.refOrderNumber[0]
                  : '-'
              }
              alignContents="flex-start"
              isAmount={true}
            />
          </View>
        </>
      }
      thirdSection={
        <>
          <Divider
            style={{
              height: 1,
              backgroundColor: colors['lightTheme'].background,
              marginHorizontal: 16,
            }}
          />
          {invoiceItem?.docNumber && (
            <View
              style={[
                globalStyles.bottomBorderR16,
                globalStyles.pH16,
                globalStyles.pV4,
                globalStyles.flexColumnAlFlexEnd,
                { backgroundColor: 'white' },
              ]}
            >
              <DownloadButton onPressDownload={onDownloadPress} />
            </View>
          )}
        </>
      }
    />
  );
};
