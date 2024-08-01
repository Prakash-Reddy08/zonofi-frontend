import { Invoice } from '@zonofi/seller-rtk-store';
import React from 'react';
import { View, Text } from 'react-native';
import { colors, globalStyles } from '../styles';
import { ACTUAL_WIDTH, Strings, ZONOAPPROUTES } from '../constants';
import moment from 'moment';
import { getFormattedAmount } from '@zonofi/common';
import {
  HeaderWithSub,
  ThreeVerticalSectionsCard,
} from '../bottom-navigation-stack';
import { SVGS } from '../assets';
import { Tag } from '../common';
import { Divider } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { camelCase, startCase } from 'lodash';
import Icon from 'react-native-easy-icon';
import { TouchableOpacity } from 'react-native';

interface InvoiceInfoCardProps {
  item: Invoice;
  isShowCustomerName?: boolean;
  screen?: string;
  onPaymentInvoicePress?: (item: Invoice) => void;
  requiredThirdSection?: React.ReactNode;
  onCloseModal?: () => void;
}

export const InvoiceInfoCard: React.FC<InvoiceInfoCardProps> = ({
  item,
  isShowCustomerName,
  screen = '',
  onPaymentInvoicePress,
  requiredThirdSection,
  onCloseModal,
}) => {
  const navigation = useNavigation();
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

  const onPress = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
      screen: ZONOAPPROUTES.INVOICE_DETAILS_SCREEN,
      params: {
        id: item?.id,
      },
    });
    onCloseModal?.();
  };

  const InvoiceInfoCardData = () => {
    return (
      <ThreeVerticalSectionsCard
        onPress={onPress}
        containerStyles={[globalStyles.flex1, globalStyles.mV5]}
        disabled={screen === 'payment'}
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

              <Tag
                text={invoiceStatus[item?.invoiceStatus]?.text}
                backgroundColor={invoiceStatus[item?.invoiceStatus]?.background}
                textColor={invoiceStatus[item?.invoiceStatus]?.color}
                containerStyle={[globalStyles.pH8, globalStyles.borderRd4]}
                font={[globalStyles.ttHovesMedium12]}
              />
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
              sub={moment(item?.invoiceDate).format('MMMM D, YYYY')}
              containerStyle={globalStyles.flex1}
            />
            <HeaderWithSub
              header={Strings.DUE_DATE}
              sub={moment(item?.dueDate).format('MMMM D, YYYY')}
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
                header={Strings.BAlANCE_AMOUNT}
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
  return (
    <>
      {screen === 'payment' ? (
        <TouchableOpacity
          onPress={() => onPaymentInvoicePress(item)}
          activeOpacity={0.7}
          style={[
            globalStyles.borderRd8,
            globalStyles.mV4,
            globalStyles.pL16,
            globalStyles.flexRow,
            item.isSelected && globalStyles.borderWidth2,
            {
              backgroundColor: colors['lightTheme'].secondary,
              borderColor: item.isSelected
                ? colors['lightTheme'].brandiesBlue
                : '',
            },
          ]}
        >
          <Icon
            type={'material-community'}
            name={
              item.isSelected ? 'checkbox-marked' : 'checkbox-blank-outline'
            }
            color={
              item.isSelected
                ? colors['lightTheme'].brandiesBlue
                : colors['lightTheme'].textSecondaryGRey
            }
            size={16}
            style={[globalStyles.mT32]}
          />
          <InvoiceInfoCardData />
        </TouchableOpacity>
      ) : (
        <InvoiceInfoCardData />
      )}
    </>
  );
};
