import React, { useContext } from 'react';
import { View, Text } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import { Colors } from '../colors';
import { currencyFormat, isWeb } from '@zonofi/seller-helpers';
import { RFPercentage } from 'react-native-responsive-fontsize';
import { InvoiceArrow } from '../../Icons';
import moment from 'moment-timezone';
import { getFitlerSelectionOptionQueryParamCode } from '../helpers/helpers';
import { PaymentInvoicesStatusParamCode } from '../types/enum';
import { SVGS } from '../../Assets';
import { BillDetail, Invoice } from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';

interface InvoiceMainDetailsProps {
  data: Invoice;
  billDetails: BillDetail;
}
const isWebPlatform = isWeb();
const TEXT_INPUT_SIZE = 16;
const InvoiceMainDetails: React.FC<InvoiceMainDetailsProps> = ({
  data,
  billDetails,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const themeDefault = useTheme() as any;
  const { fonts, fontSize } = themeDefault;

  const getStatusStyle = (paymentStatus) => {
    switch (paymentStatus) {
      case 'P':
        return {
          color: theme.status.default,
          backgroundColor: theme.status.background.default,
        };
      case 'PD':
        return {
          color: theme.status.success,
          backgroundColor: theme.status.background.success,
        };
      case 'PP':
        return {
          color: theme.status.success,
          backgroundColor: theme.status.background.success,
        };
      case 'OD':
        return {
          color: theme.status.danger,
          backgroundColor: theme.status.background.danger,
        };
      case 'C':
        return {
          color: theme.status.danger,
          backgroundColor: theme.status.background.danger,
        };
      default:
        return {
          color: theme.status.default,
          backgroundColor: theme.status.background.default,
        };
    }
  };
  const getInvoicePaymentStatusAsset = (paymentStatus) => {
    switch (paymentStatus) {
      case 'P':
        return <img src={SVGS.OverDue} height={10} width={10} />;
      case 'PP':
        return <img src={SVGS.OverDue} height={10} width={10} />;
      case 'PD':
        return <img src={SVGS.SuccessTick} height={10} width={10} />;
      case 'OD':
        return <img src={SVGS.OverDue} height={10} width={10} />;
      case 'C':
        return <img src={SVGS.CancelledIcon} height={10} width={10} />;
      default:
        return null;
    }
  };
  const isOverDue =
    [
      PaymentInvoicesStatusParamCode.Pending as string,
      PaymentInvoicesStatusParamCode.PartiallyPaid as string,
    ].includes(data?.invoiceStatus) && moment().diff(data.dueDate, 'days') > 0;

  return (
    <View
      style={[
        styles.details,
        {
          backgroundColor: theme.linearGradient.secondary,
        },
      ]}
    >
      <View
        style={[
          styles.detailsHeader,
          {
            backgroundColor: theme.linearGradient.primary,
          },
        ]}
      >
        <View style={styles.detailsHeaderLeftContent}>
          <Text
            style={[
              styles.detailsMainHeaderText,
              {
                color: theme.details.header,
              },
            ]}
          >
            Invoice No • {data?.referenceInvoiceNumber}
          </Text>
          <View
            style={[
              {
                paddingVertical: 6,
                borderRadius: 4,
                width: data?.invoiceStatus === 'PP' ? '94%' : '50%',
              },
              getStatusStyle(
                isOverDue
                  ? PaymentInvoicesStatusParamCode.OverDue
                  : data?.invoiceStatus
              ),
            ]}
          >
            <Text
              style={[
                fontSize.p10,
                fonts.semiBold,
                {
                  color: getStatusStyle(
                    isOverDue
                      ? PaymentInvoicesStatusParamCode.OverDue
                      : data?.invoiceStatus
                  ).color,
                  letterSpacing: 1,
                  textTransform: 'uppercase',
                  textAlign: 'center',
                  lineHeight: 12,
                },
              ]}
            >
              <Text style={{ lineHeight: 12, textAlignVertical: 'center' }}>
                {getInvoicePaymentStatusAsset(data?.invoiceStatus)}
              </Text>
              {data?.invoiceStatus === 'PP' && isOverDue
                ? 'Partially Paid'
                : getFitlerSelectionOptionQueryParamCode(
                    isOverDue
                      ? PaymentInvoicesStatusParamCode.OverDue
                      : data?.invoiceStatus,
                    false
                  )}
            </Text>
          </View>
        </View>
        <View style={styles.detailHeaderPartition} />
        <View style={styles.detailsOtherHeader}>
          <View>
            <Text
              style={[
                styles.detailsOtherHeaderText,
                {
                  color: theme.details.subheader,
                },
              ]}
            >
              INVOICE AMOUNT
            </Text>
            <Text
              style={[
                styles.detailsOtherHeaderBelowText,
                {
                  color: theme.text.primary,
                },
              ]}
            >
              {currencyFormat.format(data?.invoiceAmount ?? 0)}
            </Text>
          </View>
          <View>
            <Text
              style={[
                styles.detailsOtherHeaderText,
                {
                  color: theme.details.subheader,
                },
              ]}
            >
              RECEIVED AMOUNT
            </Text>
            <Text
              style={[
                styles.detailsOtherHeaderBelowText,
                {
                  color: theme.text.primary,
                },
              ]}
            >
              {currencyFormat.format(Number(data?.paidAmount) ?? 0)}
            </Text>
          </View>
          <View>
            <Text
              style={[
                styles.detailsOtherHeaderText,
                {
                  color: theme.details.subheader,
                },
              ]}
            >
              BALANCE AMOUNT
            </Text>
            <Text
              style={[
                styles.detailsOtherHeaderBelowText,
                {
                  color: theme.text.primary,
                },
              ]}
            >
              {currencyFormat.format(
                data?.invoiceAmount - Number(data?.paidAmount) ?? 0
              )}
            </Text>
          </View>
        </View>
      </View>
      <View style={styles.detailsReceiverBillTo}>
        <View>
          <Text style={styles.detailsFromHeaderText}>FROM</Text>
          <Text style={styles.detailsFromDetailText}>
            {billDetails?.seller?.name}
          </Text>
          <Text
            style={[
              styles.detailsFromPhoneNumberText,
              {
                color: theme.details.subheader,
              },
            ]}
          >
            PHONE NO • +91{' '}
            {billDetails?.seller?.phoneNumber?.length > 10
              ? billDetails?.seller?.phoneNumber.substring(3)
              : billDetails?.seller?.phoneNumber}
          </Text>
        </View>
        <View style={[styles.detailsArrow, styles.marginBillTo]}>
          <InvoiceArrow />
        </View>
        <View style={styles.marginBillTo}>
          <Text style={styles.detailsFromHeaderText}>BILL TO</Text>
          <Text style={styles.detailsFromDetailText}>
            {billDetails?.customer?.name}
          </Text>
          <Text
            style={[
              styles.detailsFromPhoneNumberText,
              {
                color: theme.details.subheader,
              },
            ]}
          >
            PHONE NO • +91{' '}
            {billDetails?.customer?.phoneNumber?.length > 10
              ? billDetails?.customer?.phoneNumber.substring(3)
              : billDetails?.customer?.phoneNumber}
          </Text>
        </View>
      </View>
      <View style={styles.detailsDueDate}>
        <View style={styles.detailsDueDateDetails}>
          <View>
            <Text
              style={[
                styles.detailsDueDateDetailsHeader,
                {
                  color: theme.details.subheader,
                },
              ]}
            >
              INVOICE DATE
            </Text>
            <Text
              style={[
                styles.detailsDueDateDetailsValue,
                {
                  color: theme.details.header,
                },
              ]}
            >
              {moment(data?.invoiceDate).format('Do MMM, YYYY')}
            </Text>
          </View>
          <View style={styles.marginLeftDueDate}>
            <Text
              style={[
                styles.detailsDueDateDetailsHeader,
                {
                  color: theme.details.subheader,
                },
              ]}
            >
              DUE DATE
            </Text>
            <Text
              style={[
                styles.detailsDueDateDetailsValue,
                {
                  color: theme.details.header,
                },
              ]}
            >
              {moment(data?.dueDate).format('Do MMM, YYYY')}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  details: {
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    borderRadius: 6,
    border: '1px solid #34353E',
    marginHorizontal: '1%',
    marginTop: '1%',
    height: '38%',
  },
  detailsHeader: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    borderRadius: 6,
    marginVertical: '1%',
    marginLeft: '1%',
    height: '31%',
    width: '98%',
  },

  detailsHeaderLeftContent: {
    marginHorizontal: '2%',
  },
  detailHeaderPartition: {
    height: '100%',
    border: '1px solid #34353E',
  },
  detailsMainHeaderText: {
    fontFamily: 'Fira Sans',
    fontSize: RFPercentage(1.55),
  },
  detailsOtherHeader: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    width: '60%',
  },
  detailsOtherHeaderText: {
    letterSpacing: '1.4px',
    textTransform: 'uppercase',
    fontFamily: 'Fira Sans',
    fontSize: RFPercentage(1.09),
    fontWeight: 600,
    opacity: 1,
  },
  detailsOtherHeaderBelowText: {
    fontFamily: 'Fira Sans',
    fontSize: RFPercentage(1.55),
    opacity: 1,
  },
  detailsReceiverBillTo: {
    flexDirection: 'row',
    marginLeft: '3%',
    color: '#FFFFFF',
  },
  detailsFromHeaderText: {
    fontFamily: 'Fira Sans',
    fontSize: RFPercentage(0.93),
    fontWeight: 600,
    letterSpacing: '1.2px',
    color: '#86D1FA',
    textTransform: 'uppercase',
    opacity: 1,
  },
  detailsFromDetailText: {
    fontFamily: 'Fira Sans',
    fontSize: RFPercentage(1.55),
    color: '#E4E4E4',
    opacity: 1,
    marginTop: '4%',
  },
  detailsFromPhoneNumberText: {
    fontFamily: 'Fira Sans',
    fontSize: RFPercentage(1.09),
    letterSpacing: '1.4px',
    textTransform: 'uppercase',
    opacity: 1,
    marginTop: '2%',
  },
  detailsArrow: {
    justifyContent: 'center',
  },
  marginBillTo: {
    marginLeft: '12%',
  },
  detailsDueDate: {
    flexDirection: 'row',
    width: '100%',
    color: '#FFFFFF',
  },
  detailsDueDateDetails: {
    flexDirection: 'row',
    width: '50%',
    marginLeft: '3%',
    marginTop: '1.5%',
  },
  detailsDueDateDetailsHeader: {
    letterSpacing: '1.4px',
    fontFamily: 'Fira Sans',
    fontSize: RFPercentage(1.09),
    textTransform: 'uppercase',
    opacity: 1,
  },
  detailsDueDateDetailsValue: {
    fontFamily: 'Fira Sans',
    fontSize: RFPercentage(1.24),
    opacity: 1,
    marginTop: '3%',
  },
  marginLeftDueDate: {
    marginLeft: '14%',
  },
  detailFieldGroup: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flext-start',
    alignItems: 'center',
    backgroundColor: Colors.zonoBlackishShade,
    borderRadius: 6,
    width: '96%',
    marginTop: '0%',
  },
  detailFieldGroupLeft: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flext-start',
    alignItems: 'center',
    backgroundColor: Colors.zonoBlackishShade,
    borderRadius: 6,
    width: '85%',
    marginTop: '1%',
  },
  input: {
    padding: '0 0',
  },
  inputContainerStyle: {
    borderColor: '#34353e',
    borderWidth: 1,
    height: 45,
    borderRadius: '6rem',
    paddingTop: '20rem',
    marginRight: 49,
    width: '32%',
    zIndex: isWebPlatform ? -1 : 0,
  },
  inputContainerStyleWithoutBorder: {
    height: 45,
    borderWidth: 0,
    borderRadius: '6rem',
    paddingTop: '20rem',
    marginRight: 49,
    width: '32%',
    zIndex: isWebPlatform ? -1 : 0,
  },
  inputContainerStyleNotes: {
    borderColor: '#34353e',
    borderWidth: 1,
    height: 45,
    borderRadius: '6rem',
    paddingTop: '20rem',
    marginRight: 49,
    width: '68.5%',
    zIndex: isWebPlatform ? -1 : 0,
  },
  textInputStyle: {
    fontSize: `${TEXT_INPUT_SIZE}rem`,
    paddingVertical: 0,
    paddingLeft: '15rem',
  },
  placeholderTextstyle: {
    marginTop: isWebPlatform ? -9 : -4,
  },
  detailFieldLabel: { fontSize: '0.8rem/1.6rem', color: '#9295A5' },
  detailFieldValue: { fontSize: '0.9rem/1.2rem', color: '#FFFFFF' },
  marginTopPointFive: { marginTop: '1%' },
  marginBottomOne: { marginBottom: '1%' },
});

export default InvoiceMainDetails;
