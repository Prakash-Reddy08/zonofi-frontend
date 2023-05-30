import React, { useContext } from 'react';
import { View, Text } from 'react-native';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import { Colors } from '../colors';
import { isWeb } from '@zonofi/seller-helpers';
import { getMapOfPaymentsModeCode } from '../helpers';
//todo
import { RFPercentage } from 'react-native-responsive-fontsize';
import { PaymentModeCode } from '../types/enums';
import { PaymentModeObj } from '../constants';
import { PaymentSettleMentStatusEnum } from '../types/enums';
import _ from 'lodash';
import { RecordDetails } from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';

interface PaymentDetailsViewProps {
  recordDetails: RecordDetails;
  customerName: any;
}
const isWebPlatform = isWeb();
const TEXT_INPUT_SIZE = 16;
const PaymentDetailsView: React.FC<PaymentDetailsViewProps> = ({
  recordDetails,
  customerName,
}) => {
  const themeDefault = useTheme() as any;
  const { fonts, fontSize } = themeDefault;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const getStatusStyle = (paymentStatus) => {
    switch (paymentStatus) {
      case 'P':
        return {
          text: 'SUCCESSFUL',
          color: theme.status.accent,
          backgroundColor: theme.status.background.accent,
        };
      case 'C':
        return {
          text: 'PENDING',
          color: theme.status.neutral,
          backgroundColor: theme.status.background.neutral,
        };
      case 'F':
        return {
          text: 'UNSUCCESSFUL',
          color: theme.status.danger,
          backgroundColor: theme.status.background.danger,
        };
      case 'N':
        return {
          text: 'CANCELLED',
          color: theme.status.danger,
          backgroundColor: theme.status.background.danger,
        };
      case 'SS':
        return {
          text: 'SETTLED',
          color: theme.status.success,
          backgroundColor: theme.status.background.success,
        };
      case 'SSI':
        return {
          text: 'SETTLMENT INITIATED',
          color: theme.status.success,
          backgroundColor: theme.status.background.success,
        };
      default:
        return { text: '', color: '', backgroundColor: '' };
    }
  };

  const getPaymentStatusByEnumValue = (enumValue) => {
    let keys = Object.keys(PaymentSettleMentStatusEnum).filter(
      (x) => PaymentSettleMentStatusEnum[x] === enumValue
    );
    return keys.length > 0
      ? keys[0]
          ?.split('_')
          .map((x) => {
            return `${x.charAt(0).toUpperCase()}${x.slice(1).toLowerCase()}`;
          })
          .join(' ')
      : null;
  };

  const renderField = (label: string, text: string, width, left, font) => {
    return (
      <View
        style={[
          themeDefault.fonts.regular,
          styles.renderFieldMainViewStyle,
          {
            width: width,
            marginLeft: left,
            justifyContent: 'space-evenly',
          },
        ]}
      >
        <View>
          <Text
            style={[
              themeDefault.fonts.regular,
              {
                fontSize: font ?? '1.1vw',
                color: '#9295A5',
                fontWeight: '600',
                flexWrap: 'wrap',
              },
            ]}
          >
            {label}
          </Text>
          <Text
            style={[
              themeDefault.fonts.regular,
              {
                fontSize: font ? font - 1 : '1.2vw',
                color: theme.text.primary,
                marginTop: 3,
                flexWrap: 'wrap',
              },
            ]}
          >
            {text}
          </Text>
        </View>
      </View>
    );
  };
  const renderNotes = (label: string, text: string, width, left, font) => {
    return (
      <View
        style={[
          themeDefault.fonts.regular,
          styles.renderFieldMainViewStyle,
          {
            width: width,
            marginLeft: left,
          },
        ]}
      >
        <View>
          <Text
            style={[
              themeDefault.fonts.regular,
              {
                fontSize: font ?? '1.1vw',
                color: '#9295A5',
                fontWeight: '600',
              },
            ]}
          >
            {label}
          </Text>
          <Text
            numberOfLines={1}
            style={[
              themeDefault.fonts.regular,
              {
                fontSize: font ? font - 1 : '1.2vw',
                color: theme.text.primary,
                marginTop: 5,
                width: '96%',
              },
            ]}
          >
            {text}
          </Text>
        </View>
      </View>
    );
  };
  console.log(recordDetails, 'recordDetails');

  return (
    <View
      style={[
        styles.details,
        {
          height: recordDetails.status === 'P' ? '30%' : '15%',
          backgroundColor: theme.linearGradient.secondary,
        },
      ]}
    >
      <View
        style={[
          styles.detailsHeader,
          {
            height: recordDetails.status === 'P' ? '43%' : '80%',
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
            Payment ID : {recordDetails.paymentId ?? 'Unknown'}
          </Text>
          <View
            style={[
              {
                paddingVertical: 6,
                borderRadius: 4,
                flexWrap: 'wrap',
                paddingHorizontal: 6,
                width: '9rem',
                marginTop: 2,
              },
              getStatusStyle(
                !_.isEmpty(recordDetails.paymentSettleMent)
                  ? recordDetails.paymentSettleMent.settlementStatus
                  : recordDetails.status
              ),
            ]}
          >
            <Text
              style={[
                fontSize.p10,
                fonts.semiBold,
                {
                  color: getStatusStyle(
                    !_.isEmpty(recordDetails.paymentSettleMent)
                      ? recordDetails.paymentSettleMent.settlementStatus
                      : recordDetails.status
                  ).color,
                  letterSpacing: 1,
                  textTransform: 'uppercase',
                  textAlign: 'center',
                },
              ]}
            >
              {
                getStatusStyle(
                  !_.isEmpty(recordDetails.paymentSettleMent)
                    ? recordDetails.paymentSettleMent.settlementStatus
                    : recordDetails.status
                ).text
              }
            </Text>
          </View>
        </View>
        <View style={styles.detailHeaderPartition} />
        <View style={styles.detailsOtherHeader}>
          {renderField('CUSTOMER NAME', customerName ?? '-', '', '2%', null)}
          {renderField(
            'AMOUNT',
            `₹ ${
              recordDetails.amountPaid
                ? (+recordDetails.amountPaid)
                    .toFixed(2)
                    .toString()
                    .replace(/(\d)(?=(\d{2})+\d\.)/g, '$1,')
                : '0.00'
            }`,
            '',
            '2%',
            null
          )}
          {renderField(
            'DATE',
            ` ${recordDetails.paymentDate ?? '-'}`,
            '',
            '2%',
            null
          )}

          {renderField(
            'PAYMENT TYPE',
            PaymentModeObj.find((p) => p.key === recordDetails.paymentType)
              ?.value ?? 'OFFLINE',
            '',
            '2%',
            null
          )}
          {renderField(
            'PAYMENT MODE',
            getMapOfPaymentsModeCode(recordDetails.paymentMode) ?? ' ',
            '',
            '2%',
            null
          )}
        </View>
      </View>

      {/* /////// Payments Online //// */}

      {recordDetails.status === 'P' &&
        recordDetails.paymentMode === PaymentModeCode.Online &&
        recordDetails.paymentType === 'OFLN' && (
          <View
            style={[
              styles.detailFieldGroupView,
              {
                backgroundColor: theme.linearGradient.secondary,
              },
              styles.marginTopPointFive,
              styles.marginBottomOne,
            ]}
          >
            {renderField(
              'TRANSACTION ID',
              recordDetails.bankReference ?? '-',
              '',
              '2%',
              18
            )}
            {renderNotes(
              'NOTES',
              recordDetails.narration && recordDetails.narration !== ''
                ? recordDetails.narration
                : '-',
              // '50%',
              '',
              '2%',
              // '12%',
              18
            )}
          </View>
        )}
      {(recordDetails.paymentMode === PaymentModeCode.Card ||
        recordDetails.paymentMode === PaymentModeCode.creditCard) &&
        recordDetails.status === 'P' && (
          <View
            style={[
              styles.detailFieldGroupView,
              {
                backgroundColor: theme.linearGradient.secondary,
              },
              styles.marginTopPointFive,
              styles.marginBottomOne,
            ]}
          >
            {renderField(
              'TRANSACTION ID',
              recordDetails.bankReference ?? '-',
              '20.2%',
              '',
              18
            )}
            {renderField(
              'CARD NUMBER',
              recordDetails.cardNumber,
              '20.2%',
              '',
              18
            )}
            {recordDetails.instrumentDate &&
              renderField(
                'CARD NETWORK',
                recordDetails.cardNetwork,
                '20.2%',
                '',
                18
              )}
            {renderField('CARD TYPE', recordDetails.cardType, '20.2%', '', 18)}
            {recordDetails.narration &&
              renderField(
                'CARD BANK NAME',
                recordDetails.bankName ?? '-',
                '60%',
                '',
                18
              )}
          </View>
        )}
      {recordDetails.paymentMode === PaymentModeCode.NetBanking &&
        recordDetails.status === 'P' && (
          <View
            style={[
              styles.detailFieldGroupView,
              {
                backgroundColor: theme.linearGradient.secondary,
              },
              styles.marginTopPointFive,
              styles.marginBottomOne,
            ]}
          >
            {renderField(
              'TRANSACTION ID',
              recordDetails.bankReference ?? '-',
              '20.2%',
              '1%',
              18
            )}
            {renderField(
              'NET BANKING CODE',
              recordDetails.bankCode ?? '-',
              '20.2%',
              '2%',
              18
            )}
            {renderField(
              'NET BANKING BANK NAME',
              recordDetails.bankName ?? 'null',
              '20.2%',
              '2%',
              18
            )}
          </View>
        )}
      {recordDetails.paymentMode === PaymentModeCode.UPI &&
        recordDetails.status === 'P' && (
          <View
            style={[
              styles.detailFieldGroupView,
              {
                backgroundColor: theme.linearGradient.secondary,
              },
              styles.marginTopPointFive,
              styles.marginBottomOne,
            ]}
          >
            {renderField(
              'TRANSACTION ID',
              recordDetails.bankReference ?? '-',
              '20.2%',
              // '2%',
              '2%',
              18
            )}
            {renderField(
              'UPI ID',
              recordDetails.upiId ?? '-',
              '20.2%',
              '2%',
              18
            )}
          </View>
        )}
      {recordDetails.paymentMode === PaymentModeCode.Wallet &&
        recordDetails.status === 'P' && (
          <View
            style={[
              styles.detailFieldGroupView,
              {
                backgroundColor: theme.linearGradient.secondary,
              },
              styles.marginTopPointFive,
              styles.marginBottomOne,
            ]}
          >
            {renderField(
              'TRANSACTION ID',
              recordDetails.bankReference ?? '-',
              '',
              '2%',
              18
            )}
            {renderField(
              'CHANNEL',
              recordDetails.channel ?? '-',
              '',
              '10%',
              18
            )}
          </View>
        )}

      {/* ////Offline Payment */}

      {recordDetails.paymentMode === PaymentModeCode.OfflineCheque &&
        recordDetails.status === 'P' && (
          <View
            style={[
              styles.detailFieldGroupView,
              {
                backgroundColor: theme.linearGradient.secondary,
              },
              styles.marginTopPointFive,
              styles.marginBottomOne,
            ]}
          >
            {renderField(
              'CHEQUE NUMBER',
              recordDetails.instrumentNumber,
              '20.2%',
              '1%',
              18
            )}
            {recordDetails.instrumentDate &&
              renderField(
                'CHEQUE DATE',
                recordDetails.instrumentDate,
                '20.2%',
                '',
                18
              )}
            {renderField('BANK NAME', recordDetails.bankName, '20.2%', '', 18)}
            {renderField(
              'COLLECTED BY',
              recordDetails.collectedBy,
              '20.2%',
              '2%',
              18
            )}
            {renderNotes(
              'NOTES',
              recordDetails.narration && recordDetails.narration !== ''
                ? recordDetails.narration
                : '-',
              '18%',
              '',
              18
            )}
          </View>
        )}
      {recordDetails.paymentMode === PaymentModeCode.OfflineCash &&
        recordDetails.status === 'P' && (
          <View
            style={[
              styles.detailFieldGroupView,
              {
                backgroundColor: theme.linearGradient.secondary,
              },
              styles.marginBottomOne,
            ]}
          >
            ,
            {renderField(
              'COLLECTED BY',
              recordDetails.collectedBy,
              '20.2%',
              '2%',
              18
            )}
            {renderNotes(
              'NOTES',
              recordDetails.narration && recordDetails.narration !== ''
                ? recordDetails.narration
                : '-',
              '50%',
              '',
              18
            )}
          </View>
        )}
      {recordDetails.paymentMode === PaymentModeCode.offlineDD &&
        recordDetails.status === 'P' &&
        recordDetails.narration && (
          <View
            style={[
              styles.detailFieldGroupView,
              {
                backgroundColor: theme.linearGradient.secondary,
              },
              styles.marginBottomOne,
            ]}
          >
            ,
            {renderField(
              'DRAFT NUMBER',
              recordDetails.instrumentNumber,
              '20.2%',
              '1%',
              18
            )}
            {renderField(
              'COLLECTED BY',
              recordDetails.collectedBy,
              '20.2%',
              '',
              18
            )}
            {renderNotes(
              'NOTES',
              recordDetails.narration && recordDetails.narration !== ''
                ? recordDetails.narration
                : '-',
              '26%',
              '',
              18
            )}
          </View>
        )}
      {!_.isEmpty(recordDetails.paymentSettleMent) && (
        <View
          style={[
            styles.detailFieldGroupView,
            {
              backgroundColor: theme.linearGradient.secondary,
            },
            styles.marginTopPointFive,
            styles.marginBottomOne,
            { marginTop: '2%' },
          ]}
        >
          {renderField(
            'SETTLEMENT STATUS',
            getPaymentStatusByEnumValue(
              recordDetails.paymentSettleMent.settlementStatus
            ) ?? '-',
            '20.2%',
            '2%',
            18
          )}
          {recordDetails.paymentSettleMent.settlementAmount &&
            renderField(
              'SETTLEMENT AMOUNT',
              `${
                recordDetails.paymentSettleMent.settlementAmount
                  ? (+recordDetails.paymentSettleMent.settlementAmount)
                      .toFixed(2)
                      .toString()
                      .replace(/(\d)(?=(\d{2})+\d\.)/g, '$1,')
                  : '-'
              }`,

              '20.2%',
              '2%',
              18
            )}
          {recordDetails.paymentSettleMent.settlementUtr &&
            renderField(
              'SETTLEMENT UTR',
              recordDetails.paymentSettleMent.settlementUtr || '-',
              '20.2%',
              '2%',
              18
            )}
          {recordDetails.paymentSettleMent.settlementUtr &&
            renderField(
              'TRANSFER UTR',
              recordDetails.paymentSettleMent?.transferUtr || '-',
              '20.2%',
              '1%',
              18
            )}
        </View>
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  details: {
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    backgroundColor: Colors.zonoBlack,
    borderRadius: 6,
    border: '1px solid #34353E',
    marginHorizontal: '1%',
    marginTop: '1%',
    marginBottom: '2%',
  },
  detailsHeader: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    backgroundColor: Colors.zonoPrimaryDark,
    borderRadius: 6,
    marginVertical: '1%',
    marginLeft: '1%',
    width: '98%',
  },
  detailsHeaderSecond: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    borderRadius: 6,
    marginVertical: '1%',
    marginLeft: '1%',
    height: '35%',
    width: '98%',
  },
  detailsHeaderLeftContent: {
    marginHorizontal: '2%',
  },
  detailsMainHeaderText: {
    color: '#E4E4E4',
    fontFamily: 'Fira Sans',
    fontSize: RFPercentage(1.55),
  },
  detailHeaderPartition: {
    height: '100%',
    border: '1px solid #34353E',
  },
  detailsOtherHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '70%',
    // borderColor: 'white',
    // borderWidth: 0.3,
  },
  detailsOtherHeaderText: {
    letterSpacing: '1.4px',
    color: '#A1A3B3',
    textTransform: 'uppercase',
    fontFamily: 'Fira Sans',
    fontSize: RFPercentage(1.09),
    fontWeight: 600,
    opacity: 1,
  },
  detailsOtherHeaderBelowText: {
    color: '#FFFFFF',
    fontFamily: 'Fira Sans',
    fontSize: RFPercentage(1.55),
    opacity: 1,
  },

  subMainContainer: {
    backgroundColor: '#1D1F27',
    // borderColor: 'white',
    // borderWidth: 0.3,
    width: '100%',
    borderRadius: 6,
    paddingTop: 20,
    paddingBottom: 20,
    paddingLeft: 15,
    paddingRight: 15,
  },
  detailFieldGroup: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flext-start',
    alignItems: 'center',
    borderRadius: 6,
    width: '97%',
    marginTop: '0%',
    backgroundColor: '#21222B',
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
  verticleLine: {
    height: '200%',
    width: 3,
    backgroundColor: 'blue',
  },
  detailFieldGroupView: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flext-start',
    alignItems: 'center',
    borderRadius: 6,
    width: '97%',
    marginTop: '0%',
  },
  renderPaymentIdStyle: {
    // borderColor: 'blue',
    // borderWidth: 0.5,
    flexDirection: 'row',
    paddingTop: 30,
    paddingBottom: 30,
    marginLeft: '1.4%',
  },
  renderPaymentIdViewStyle: {
    // borderColor: 'red',
    // borderWidth: 0.5,
    // margin: 'auto',
    width: '100%',
    // paddingLeft: 20,
  },
  renderPaymentIdTextStyle: {
    fontSize: '1.4vw',
    color: '#FFFFFF',
    // borderColor: 'red',
    // borderWidth: 0.5,
    width: '100%',
  },
  renderPaymentStatusView: {
    backgroundColor: '#2F4445',
    width: '51%',
    alignContent: 'center',
    alignItems: 'center',
    height: 25,
    marginTop: 8,
    borderRadius: 4,
    opacity: 1,
    textAlign: 'center',
    padding: 4,
  },
  renderFieldMainViewStyle: {
    paddingLeft: '20px',
    // borderColor: 'blue',
    // borderWidth: 0.4,
    paddingTop: 40,
    paddingBottom: 50,
  },
});

export default PaymentDetailsView;
