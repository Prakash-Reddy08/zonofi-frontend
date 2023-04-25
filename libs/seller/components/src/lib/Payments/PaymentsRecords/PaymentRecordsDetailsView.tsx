import React from 'react';
import { View, Text } from 'react-native';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';

// removed seller store

// import { RecordDetails } from '@zonofi/seller-store';
import { Colors } from '../colors';
import { isWeb } from '@zonofi/seller-helpers';
import { getMapOfPaymentsModeCode, paymentStatuses } from '../helpers';
import { PaymentModeCode } from '../types/enums';
import { PaymentModeObj } from '../constants';


// RecordDetails interface should be here
interface PaymentRecordsDetailsViewProps {
  recordDetails: any;
  customerName: any;
  teamMember: any;
}
const isWebPlatform = isWeb();
const TEXT_INPUT_SIZE = 16;
const PaymentRecordsDetailsView: React.FC<PaymentRecordsDetailsViewProps> = ({
  recordDetails,
  customerName,
  teamMember,
}) => {
  const theme = useTheme() as any;
  const renderField = (label: string, text: string, width = '13%') => {
    return (
      <View style={[theme.fonts.regular, { width: width }]}>
        <Text
          style={[
            theme.fonts.regular,
            { fontSize: '0.8rem', color: '#9295A5' },
          ]}
        >
          {label}
        </Text>
        <Text
          style={[
            theme.fonts.regular,
            { fontSize: '0.9rem', color: '#FFFFFF' },
          ]}
        >
          {text}
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.details}>
      <View
        style={[
          styles.detailFieldGroup,
          styles.marginTopPointFive,
          !recordDetails?.narration && styles.marginBottomOne,
        ]}
      >
        {renderField('Date', recordDetails.date)}
        {renderField('Customer Name', customerName ?? '-')}
        {renderField(
          'Amount',
          `₹ ${
            recordDetails.amountPaid
              ? (+recordDetails.amountPaid)
                  .toFixed(2)
                  .toString()
                  .replace(/(\d)(?=(\d{2})+\d\.)/g, '$1,')
              : '0.00'
          }`
        )}
        {renderField(
          'Type Of Payment',
          PaymentModeObj.find((p) => p.key === recordDetails.paymentType)
            ?.value ?? ' '
        )}
        {renderField(
          'Mode Of Payment',
          getMapOfPaymentsModeCode(recordDetails.paymentMode) ?? ' '
        )}
        {recordDetails.paymentMode === PaymentModeCode.Online &&
          renderField('Transaction Id', recordDetails.paymentRefCode)}
        {renderField(
          'Status',
          paymentStatuses.find((ps) => ps.value === recordDetails.status)
            ?.key ?? ''
        )}
        {renderField('Team Member', teamMember ?? '-')}
      </View>
      {recordDetails.paymentMode === PaymentModeCode.OfflineCheque && (
        <View
          style={[
            styles.detailFieldGroup,
            styles.marginTopPointFive,
            styles.marginBottomOne,
          ]}
        >
          {renderField('Cheque Number', recordDetails.instrumentNumber)}
          {recordDetails.instrumentDate &&
            renderField('Cheque Date', recordDetails.instrumentDate)}
          {renderField('Bank Name', recordDetails.bankName)}
          {recordDetails.narration &&
            renderField('Notes', recordDetails.narration, '60%')}
        </View>
      )}

      {recordDetails.paymentMode !== PaymentModeCode.OfflineCheque &&
        recordDetails.narration && (
          <View style={[styles.detailFieldGroup, styles.marginBottomOne]}>
            {recordDetails.narration &&
              renderField('Notes', recordDetails.narration, '100%')}
          </View>
        )}
    </View>
  );
};

const styles = EStyleSheet.create({
  details: {
    flex: 1,
    justifyContent: 'space-evenly',
    alignItems: 'center',
    backgroundColor: Colors.zonoBlackishShade,
    borderRadius: 6,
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

export default PaymentRecordsDetailsView;
